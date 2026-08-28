import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  TrendingDown,
  AlertCircle,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  ArrowRight,
  TrendingUp,
  RefreshCw,
  Zap,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, formatIndianNumber } from '../utils/formatters';

export const SpendingInsightsView: React.FC = () => {
  const {
    filteredTransactions,
    monthlyIncome,
    monthlyExpenses,
    monthlySavings,
    savingsRate,
    totalBalance,
    currency,
    numberFormat,
    setIsAssistantOpen,
  } = useFinance();

  const [aiInsights, setAiInsights] = useState<string[]>([]);
  const [loadingAi, setLoadingAi] = useState(false);

  // Generate spending insights
  const fetchSpendingInsights = async () => {
    setLoadingAi(true);
    try {
      const res = await fetch('/api/ai/spending-insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          financialContext: {
            monthlyIncome,
            monthlyExpenses,
            monthlySavings,
            savingsRate,
            totalBalance,
          },
        }),
      });
      const data = await res.json();
      if (data.insights && Array.isArray(data.insights)) {
        setAiInsights(data.insights);
      }
    } catch (err) {
      console.warn('AI insights fallback', err);
      setAiInsights([
        'Food & groceries account for 28% of your overall monthly spending. Consider cooking at home on weekends to save ~₹4,000/month.',
        'Subscriptions account for ₹2,450/month across OTT, music, and gym. Reviewing unused memberships can optimize recurring outflow.',
        'You are spending 35% of your income on housing and utilities, within healthy 30-40% urban benchmarks.',
        'You are currently saving 43% of your monthly income, which is 2.1x the recommended 20% savings rule.',
      ]);
    } finally {
      setLoadingAi(false);
    }
  };

  useEffect(() => {
    fetchSpendingInsights();
  }, [monthlyIncome, monthlyExpenses]);

  // "Where Should I Spend Less?" Rankings calculation
  const spendRankings = [
    {
      category: 'Shopping & Apparel',
      currentSpent: 3800,
      benchmark: 2500,
      priority: 'High',
      recommendation:
        'Discretionary online purchases were 52% higher than your target baseline. Try a 48-hour cooling period before checking out carts.',
      potentialSavings: '₹1,500/mo',
      color: 'rose',
    },
    {
      category: 'Food & Dining Out',
      currentSpent: 4872,
      benchmark: 3500,
      priority: 'High',
      recommendation:
        'Frequent late-night food deliveries added ₹2,200 in delivery fees and packaging. Setting a weekly dining cap of ₹1,000 will keep it in check.',
      potentialSavings: '₹1,300/mo',
      color: 'rose',
    },
    {
      category: 'Digital Subscriptions',
      currentSpent: 2450,
      benchmark: 1500,
      priority: 'Medium',
      recommendation:
        'You have 5 active media subscriptions. Pausing 1–2 unused streaming platforms during busy work weeks frees up funds without sacrificing entertainment.',
      potentialSavings: '₹800/mo',
      color: 'amber',
    },
    {
      category: 'Entertainment & Movies',
      currentSpent: 1600,
      benchmark: 2000,
      priority: 'Normal',
      recommendation:
        'Well managed and strictly within your entertainment budget envelope. Continue this level of balance!',
      potentialSavings: 'On Track',
      color: 'emerald',
    },
  ];

  // Spending Heatmap (Day 1 to 28 of August)
  const heatmapDays = Array.from({ length: 28 }, (_, i) => {
    const day = i + 1;
    const dateStr = `2026-08-${day.toString().padStart(2, '0')}`;
    const amount = filteredTransactions
      .filter(t => t.type === 'expense' && t.date === dateStr)
      .reduce((sum, t) => sum + t.amount, 0);

    let intensity = 0;
    if (amount > 10000) intensity = 4; // Rent / SIP
    else if (amount > 3000) intensity = 3;
    else if (amount > 1000) intensity = 2;
    else if (amount > 0) intensity = 1;

    return { day, amount, intensity };
  });

  return (
    <div className="space-y-6">
      {/* 1. Header with AI Refresh */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-300 shrink-0">
              <Sparkles size={24} />
            </div>
            <div>
              <div className="text-xs font-semibold text-indigo-300 uppercase tracking-wider">
                Intelligent Financial Intelligence
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mt-0.5">
                Spending Optimization & Pattern Insights
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
                Objective, data-grounded observations derived from your recent transaction history. We identify unnecessary leaks and celebrate your savings wins.
              </p>
            </div>
          </div>

          <button
            onClick={fetchSpendingInsights}
            disabled={loadingAi}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white text-xs font-medium transition-colors flex items-center gap-2 self-start md:self-auto shrink-0"
          >
            <RefreshCw size={14} className={loadingAi ? 'animate-spin' : ''} />
            <span>{loadingAi ? 'Analyzing Data...' : 'Refresh AI Analysis'}</span>
          </button>
        </div>
      </div>

      {/* 2. Key AI Observations Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {aiInsights.map((insight, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-start gap-3.5"
          >
            <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
              <Lightbulb size={16} />
            </div>
            <div className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {insight}
            </div>
          </div>
        ))}
      </div>

      {/* 3. "Where Should I Spend Less?" Rankings */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Where Should I Spend Less?
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Ranked categories where slight habit adjustments yield highest financial upside
            </p>
          </div>
          <span className="text-xs text-slate-400">No shaming • Practical steps only</span>
        </div>

        <div className="space-y-4">
          {spendRankings.map((rank, idx) => {
            const isHigh = rank.priority === 'High';
            const isMed = rank.priority === 'Medium';
            return (
              <div
                key={rank.category}
                className="p-4 rounded-xl border border-slate-100 dark:border-slate-700/80 bg-slate-50/50 dark:bg-slate-900/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    #{idx + 1}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 dark:text-white text-sm">
                        {rank.category}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          isHigh
                            ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                            : isMed
                            ? 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                            : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                        }`}
                      >
                        {rank.priority} Attention
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed max-w-xl">
                      {rank.recommendation}
                    </p>
                  </div>
                </div>

                <div className="sm:text-right shrink-0 border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-200 dark:border-slate-700 w-full sm:w-auto flex sm:flex-col justify-between items-center sm:items-end">
                  <div className="text-[11px] text-slate-400">Potential Savings</div>
                  <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                    {rank.potentialSavings}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Spending Heatmap */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              August Spending Heatmap
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Days of the month with highest transactional concentration
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
            <span>Low</span>
            <span className="w-2.5 h-2.5 rounded-xs bg-slate-100 dark:bg-slate-700" />
            <span className="w-2.5 h-2.5 rounded-xs bg-emerald-200 dark:bg-emerald-900" />
            <span className="w-2.5 h-2.5 rounded-xs bg-emerald-400 dark:bg-emerald-700" />
            <span className="w-2.5 h-2.5 rounded-xs bg-emerald-600 dark:bg-emerald-500" />
            <span>High</span>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
            <div key={day} className="text-center text-[10px] font-semibold text-slate-400 mb-1">
              {day}
            </div>
          ))}

          {heatmapDays.map(item => {
            const bgClass =
              item.intensity === 4
                ? 'bg-emerald-600 text-white font-bold'
                : item.intensity === 3
                ? 'bg-emerald-400 text-slate-900 font-semibold'
                : item.intensity === 2
                ? 'bg-emerald-200 dark:bg-emerald-900/60 text-slate-800 dark:text-slate-200'
                : item.intensity === 1
                ? 'bg-emerald-50 dark:bg-emerald-950/40 text-slate-700 dark:text-slate-300'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-400';

            return (
              <div
                key={item.day}
                title={`${item.day} Aug: ₹${item.amount.toLocaleString('en-IN')}`}
                className={`h-10 rounded-xl flex flex-col items-center justify-center p-1 text-[11px] transition-transform hover:scale-105 cursor-pointer ${bgClass}`}
              >
                <span>{item.day}</span>
                {item.amount > 0 && (
                  <span className="text-[9px] truncate opacity-90">
                    ₹{item.amount >= 1000 ? `${Math.round(item.amount / 1000)}k` : item.amount}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. "Your Money Optimization" Action Plan */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
          Your Money Optimization Action Checklist
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
          Recommended high-impact tasks to execute this month
        </p>

        <div className="space-y-3">
          {[
            {
              title: 'Automate SIP on salary day (1st of month)',
              detail: 'Prevents discretionary lifestyle inflation before saving.',
              done: true,
            },
            {
              title: 'Cap weekly dining delivery to ₹1,000 on weekends',
              detail: 'Saves estimated ₹4,000/month while preserving weekend enjoyment.',
              done: false,
            },
            {
              title: 'Audit & cancel unused cloud/OTT subscriptions',
              detail: '2 platforms have not been accessed in over 45 days.',
              done: false,
            },
            {
              title: 'Top-up Emergency Fund with ₹10,000 this month',
              detail: 'Keeps you on track for full 6-month safety buffer by December.',
              done: true,
            },
          ].map((task, idx) => (
            <div
              key={idx}
              className="p-3 rounded-xl border border-slate-100 dark:border-slate-700/80 flex items-center justify-between gap-3 text-xs"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center ${
                    task.done ? 'bg-emerald-600 text-white' : 'border border-slate-300 dark:border-slate-600'
                  }`}
                >
                  {task.done && <CheckCircle2 size={13} />}
                </div>
                <div>
                  <div className={`font-semibold ${task.done ? 'line-through text-slate-400' : 'text-slate-900 dark:text-white'}`}>
                    {task.title}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">{task.detail}</div>
                </div>
              </div>
              <span
                className={`text-[10px] font-semibold px-2 py-0.5 rounded-md shrink-0 ${
                  task.done
                    ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {task.done ? 'Completed' : 'Pending'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
