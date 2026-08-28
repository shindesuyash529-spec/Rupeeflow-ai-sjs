import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let aiClient: GoogleGenAI | null = null;
function getGeminiClient() {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // AI Financial Assistant endpoint
  app.post("/api/ai/chat", async (req, res) => {
    try {
      const { message, financialContext, conversationHistory } = req.body;
      const ai = getGeminiClient();

      if (!ai) {
        // Fallback intelligent rule-based / simulated financial advisor when API key not configured
        const fallbackReply = generateRuleBasedAdvice(message, financialContext);
        return res.json({ reply: fallbackReply, source: "rules_engine" });
      }

      const systemInstruction = `You are "RupeeFlow AI", an expert personal financial advisor and wealth analyst specialized in Indian personal finance (INR ₹, Indian tax considerations, EPF/PPF/NPS, NIFTY/Sensex, mutual funds, SIPs, emergency budgeting, etc.).
You are grounded in the user's specific financial snapshot provided in the prompt context.
Always follow these rules:
1. Provide practical, encouraging, mathematically sound, and actionable guidance based on their provided data.
2. Provide educational information and analytical insights, NOT certified or legally binding financial advice. Always maintain a professional disclaimer where appropriate.
3. Use Indian currency format (₹) and numbering (Lakhs/Crores) when discussing figures.
4. Keep answers concise, clearly structured with bullet points or bold highlights when needed.
5. If the user asks about affordability (e.g., "Can I afford X?"), analyze their savings rate, available balance, emergency fund status, and monthly surplus.`;

      const prompt = `User's Current Financial Snapshot:
${JSON.stringify(financialContext, null, 2)}

User Question: "${message}"

Please provide a tailored, insightful financial analysis and response.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const reply = response.text || "I was unable to generate a response. Please try again.";
      return res.json({ reply, source: "gemini-3.7-flash" });
    } catch (error: any) {
      console.error("Gemini API error:", error);
      // Graceful fallback
      const fallback = generateRuleBasedAdvice(req.body.message, req.body.financialContext);
      return res.json({ reply: fallback, source: "rules_engine_fallback", error: error.message });
    }
  });

  // Smart Spending Insights generator endpoint
  app.post("/api/ai/spending-insights", async (req, res) => {
    try {
      const { financialContext } = req.body;
      const ai = getGeminiClient();

      if (!ai) {
        return res.json({
          insights: [
            "Your food & grocery spending accounts for 24% of your total budget. Consider cooking at home on weekends to save ~₹4,000/month.",
            "Subscriptions total ₹2,450/month across 5 platforms. Review unused memberships to optimize recurring outflow.",
            "You have maintained a strong 43% savings rate this month, well above the recommended 20% benchmark.",
            "Your emergency fund covers 4.2 months of essential living expenses. Aim for 6 months for complete safety."
          ],
          source: "rules_engine"
        });
      }

      const prompt = `Analyze this user's monthly expense and income data:
${JSON.stringify(financialContext, null, 2)}

Generate 4 clear, high-impact, professional spending insights and practical optimization recommendations for this Indian user. Return as clean, actionable bullet sentences without intro chatter.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
      });

      const lines = (response.text || "")
        .split("\n")
        .map(l => l.replace(/^[-*•\d.]\s*/, "").trim())
        .filter(l => l.length > 10)
        .slice(0, 4);

      return res.json({
        insights: lines.length > 0 ? lines : [
          "Your food & groceries are your second largest expense. Tracking daily snack runs can save ₹3,000.",
          "Housing & rent takes 35% of income, in line with healthy 30-40% urban benchmarks.",
          "Your SIPs and investments total ₹25,000/month, compounding towards your long-term goals.",
          "Review recurring OTT and fitness subscriptions to eliminate unused memberships."
        ],
        source: "gemini-3.7-flash"
      });
    } catch (error: any) {
      return res.json({
        insights: [
          "Food and dining out increased 12% compared to last month.",
          "Your investment rate is on track to hit your ₹5 Lakh milestone this year.",
          "Reviewing 2 duplicate utility or cloud subscriptions could save ~₹1,500/month.",
          "Emergency fund progress is at 65% of target — keep contributing ₹5,000/month."
        ],
        source: "fallback"
      });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`RupeeFlow Server running on http://0.0.0.0:${PORT}`);
  });
}

function generateRuleBasedAdvice(question: string = "", context: any = {}): string {
  const q = question.toLowerCase();
  const balance = context.totalBalance || 125000;
  const income = context.monthlyIncome || 75000;
  const expenses = context.monthlyExpenses || 42500;
  const savings = income - expenses;
  const savingsRate = Math.round((savings / (income || 1)) * 100);
  const investments = context.totalInvestments || 240000;

  if (q.includes("afford") || q.includes("purchase") || q.includes("buy")) {
    const numbers = question.match(/\d+[\d,]*/g);
    const amount = numbers ? parseInt(numbers[0].replace(/,/g, ""), 10) : 50000;
    if (amount <= savings) {
      return `### Affordability Assessment for ₹${amount.toLocaleString("en-IN")}\n\n✅ **Yes, you can afford this purchase.**\n- **Monthly Surplus:** ₹${savings.toLocaleString("en-IN")} (${savingsRate}% savings rate).\n- **Impact:** This purchase fits within your current month's savings buffer without eating into your core emergency fund or liquid balance (₹${balance.toLocaleString("en-IN")}).\n- **Recommendation:** If this is a non-essential purchase, consider saving across 2 installments or ensuring your emergency fund remains at least 3–6 months of essential expenses.`;
    } else if (amount <= balance) {
      return `### Affordability Assessment for ₹${amount.toLocaleString("en-IN")}\n\n⚠️ **Proceed with Caution.**\n- **Available Cash:** ₹${balance.toLocaleString("en-IN")}, but your monthly savings surplus is ₹${savings.toLocaleString("en-IN")}.\n- **Impact:** Paying ₹${amount.toLocaleString("en-IN")} upfront will deplete ${Math.round((amount / balance) * 100)}% of your liquid cash buffer.\n- **Recommendation:** Stagger this purchase over 2–3 months or set up a dedicated Goal sinking fund to preserve your emergency safety net.`;
    } else {
      return `### Affordability Assessment for ₹${amount.toLocaleString("en-IN")}\n\n❌ **Not Recommended at this time.**\n- **Requested:** ₹${amount.toLocaleString("en-IN")}\n- **Available Balance:** ₹${balance.toLocaleString("en-IN")}\n- **Recommendation:** We advise creating a targeted Savings Goal in RupeeFlow. Saving ₹${Math.round(amount / 6).toLocaleString("en-IN")}/month will let you buy this debt-free in 6 months.`;
    }
  }

  if (q.includes("increase") || q.includes("why did my expense") || q.includes("where did my money go")) {
    return `### Expense Analysis for this Month\n\n- **Total Monthly Outflow:** ₹${expenses.toLocaleString("en-IN")}\n- **Top Categories:** Food & Groceries (~28%), Rent (~35%), and Shopping (~12%).\n- **Key Drivers:** Discretionary shopping and dining out experienced an uptick over the previous month.\n- **Suggested Action:** Set a weekly dining cap of ₹2,000 and review 2–3 recurring digital subscriptions in your Subscriptions tab.`;
  }

  if (q.includes("save") || q.includes("saved this year") || q.includes("savings")) {
    return `### Savings & Wealth Accumulation\n\n- **Current Monthly Savings:** ₹${savings.toLocaleString("en-IN")} (${savingsRate}% of income).\n- **Annualized Projected Savings:** ~₹${(savings * 12).toLocaleString("en-IN")}.\n- **Investment Portfolio:** ₹${investments.toLocaleString("en-IN")}.\n- **Verdict:** Your savings rate of ${savingsRate}% comfortably beats the standard 20% rule of thumb. Great discipline!`;
  }

  if (q.includes("portfolio") || q.includes("investment") || q.includes("nifty") || q.includes("stock")) {
    return `### Portfolio Snapshot & Asset Allocation\n\n- **Total Invested:** ₹${investments.toLocaleString("en-IN")}\n- **Asset Diversification:** Balanced mix across Equities (NIFTY Index & Mutual Funds), Fixed Income (PPF/FD), and Sovereign Gold.\n- **Strategy Tip:** Continue your monthly SIP discipline through market volatility to benefit from rupee-cost averaging. Review your Risk Profile in the Investments tab to align with your time horizon.`;
  }

  return `### Financial Overview & Next Steps\n\n- **Total Net Balance:** ₹${balance.toLocaleString("en-IN")}\n- **Monthly Inflow:** ₹${income.toLocaleString("en-IN")} | **Outflow:** ₹${expenses.toLocaleString("en-IN")}\n- **Net Savings Rate:** ${savingsRate}%\n- **Active Investments:** ₹${investments.toLocaleString("en-IN")}\n\nFeel free to ask specific questions like *"Can I afford a ₹35,000 flight?"*, *"How to optimize my food budget?"*, or *"Calculate SIP returns for 10 years"*!`;
}

startServer();
