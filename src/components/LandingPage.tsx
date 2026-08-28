import React from 'react';
import { motion } from 'motion/react';
import {
  TrendingUp,
  ShieldCheck,
  Sparkles,
  PieChart,
  ArrowRight,
  Calculator,
  Compass,
  CheckCircle2,
  Lock,
  Globe,
  Sun,
  Moon,
  Wallet,
  Activity,
  Layers,
  Award,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

interface LandingPageProps {
  onEnterApp: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onEnterApp }) => {
  const { darkMode, setDarkMode } = useFinance();

  const features = [
    {
      title: 'Capital Flow & Outflow Audit',
      description: 'Log and audit daily UPI transactions, fixed household commitments, and categorize discretionary expenditures under strict 50/30/20 fiscal parameters.',
      icon: Wallet,
      tag: 'Audit Engine',
    },
    {
      title: 'Asset Allocation & Portfolio Matrix',
      description: 'Consolidated valuation across Indian equities, Mutual Funds, Sovereign Gold Bonds, EPF/PPF, and forward-looking SIP compounding simulations.',
      icon: TrendingUp,
      tag: 'Portfolio Intelligence',
    },
    {
      title: 'Institutional AI Wealth Advisory',
      description: 'Grounded intelligence model evaluating purchase affordability, liquidity surplus allocation, and fiscal resilience against real-time balance sheets.',
      icon: Sparkles,
      tag: 'Advisory Engine',
    },
    {
      title: 'Fiscal Health & Resilience Index',
      description: 'Algorithmic 100-point scoring evaluating savings velocity, liquidity runway, debt-to-income ratio, and asset diversification metrics.',
      icon: ShieldCheck,
      tag: 'Health Index',
    },
    {
      title: 'NIFTY 50 Bluechip Equity Intelligence',
      description: 'Curated Indian market leaders demonstrating high return on equity (ROE > 18%), low debt leverage, and attractive valuations.',
      icon: Activity,
      tag: 'Equity Research',
    },
    {
      title: 'Institutional Tax & Section 80C Matrix',
      description: 'Old versus New Regime tax liability comparative simulations with standard deductions and Section 80C rebate modeling.',
      icon: Calculator,
      tag: 'Fiscal Optimization',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB] dark:bg-[#0B0F17] text-[#111827] dark:text-slate-100 flex flex-col justify-between selection:bg-[#E5E7EB] transition-colors duration-150">
      {/* Top Navbar */}
      <nav className="w-full border-b border-[#E5E7EB] dark:border-[#1F2937] bg-white/90 dark:bg-[#111827]/90 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#111827] dark:bg-white flex items-center justify-center text-white dark:text-[#111827] font-bold text-base shadow-2xs">
              ₹
            </div>
            <div>
              <span className="font-bold text-sm sm:text-base tracking-tight text-[#111827] dark:text-white">
                RupeeFlow
              </span>
              <span className="text-[10px] text-[#4338CA] dark:text-indigo-400 font-semibold ml-2 px-2 py-0.5 rounded-full bg-[#EEF2FF] dark:bg-indigo-950/60 border border-[#4338CA]/20">
                Wealth Suite
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl border border-[#E5E7EB] dark:border-[#374151] text-[#6B7280] dark:text-slate-300 hover:bg-[#F3F4F6] dark:hover:bg-slate-800 transition-colors"
              title="Toggle theme"
            >
              {darkMode ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <button
              onClick={onEnterApp}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#111827] dark:bg-white text-white dark:text-[#111827] text-xs font-semibold shadow-2xs hover:opacity-90 transition-opacity"
            >
              <span>Launch Dashboard</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF2FF] dark:bg-indigo-950/60 border border-[#4338CA]/20 text-[#4338CA] dark:text-indigo-400 text-xs font-semibold mb-6">
            <Sparkles size={13} />
            <span>Institutional Grade Personal Wealth & Financial Intelligence</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111827] dark:text-white max-w-4xl leading-tight">
            Strategic Financial Architecture. <br className="hidden sm:inline" />
            <span className="text-[#4338CA] dark:text-indigo-400">
              Disciplined Capital Compounding.
            </span>
          </h1>

          <p className="mt-5 text-sm sm:text-base text-[#6B7280] dark:text-[#9CA3AF] max-w-2xl leading-relaxed">
            The comprehensive financial intelligence and portfolio analytics suite. Reconcile monthly cash flows, enforce envelope budgeting limits, monitor sovereign holdings, and consult your grounded AI wealth advisor.
          </p>

          {/* Primary Action Button */}
          <div className="mt-8 flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={onEnterApp}
              className="w-full sm:w-auto px-7 py-3 rounded-xl bg-[#111827] dark:bg-white text-white dark:text-[#111827] font-semibold text-xs shadow-2xs hover:opacity-90 transition-all flex items-center justify-center gap-2"
            >
              <span>Access Financial Suite</span>
              <ArrowRight size={14} />
            </button>
          </div>

          {/* Value Badges */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-[#6B7280] dark:text-[#9CA3AF] font-medium">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-emerald-600 dark:text-emerald-400" />
              <span>100% Private Client-Side Persistence</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-emerald-600 dark:text-emerald-400" />
              <span>Standardized Indian Numerals (₹ Lakhs & Crores)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-emerald-600 dark:text-emerald-400" />
              <span>Grounded Wealth Intelligence Advisor</span>
            </div>
          </div>
        </motion.div>

        {/* Feature Grid with Scroll Animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
          className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full text-left"
        >
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-[#1F2937] shadow-2xs space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-lg bg-[#F3F4F6] dark:bg-slate-800 text-[#111827] dark:text-white flex items-center justify-center shadow-2xs">
                    <Icon size={16} />
                  </div>
                  <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F9FAFB] dark:bg-slate-800 text-[#6B7280] dark:text-[#9CA3AF]">
                    {feature.tag}
                  </span>
                </div>

                <h3 className="font-bold text-sm text-[#111827] dark:text-white tracking-tight">
                  {feature.title}
                </h3>

                <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-[#E5E7EB] dark:border-[#1F2937] py-6 text-center text-xs text-[#9CA3AF]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>RupeeFlow • Indian Wealth & Financial Architecture Platform</span>
          <span>Analytical Suite • All calculations operate under deterministic financial formulas</span>
        </div>
      </footer>
    </div>
  );
};
