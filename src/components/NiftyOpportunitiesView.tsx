import React from 'react';
import {
  Landmark,
  TrendingUp,
  ShieldAlert,
  AlertCircle,
  HelpCircle,
  Clock,
  Building,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, formatIndianNumber } from '../utils/formatters';

export const NiftyOpportunitiesView: React.FC = () => {
  const { niftyOpportunities, currency, numberFormat, setCurrentView, setIsAddInvestmentOpen } = useFinance();

  return (
    <div className="space-y-6">
      {/* 1. Header & Educational Disclaimer Notice */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              <Sparkles size={15} />
              Educational Market Intelligence
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
              Top 5 NIFTY Bluechip Opportunities
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Curated fundamentally strong Indian industry leaders with resilient moats, high Return on Equity (ROE), and disciplined capital allocation.
            </p>
          </div>

          <button
            onClick={() => setIsAddInvestmentOpen(true)}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition-colors self-start md:self-auto shrink-0"
          >
            + Add to Portfolio
          </button>
        </div>

        {/* Regulatory Disclaimer */}
        <div className="mt-4 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 flex items-start gap-2.5 text-xs text-amber-800 dark:text-amber-300">
          <AlertCircle size={16} className="shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <strong>Educational Disclaimer:</strong> Securities displayed are for educational and analytical study purposes only, not SEBI-registered buy/sell recommendations. Past performance is no guarantee of future returns. Please perform your independent research or consult a registered financial advisor.
          </div>
        </div>
      </div>

      {/* 2. Stock Opportunity Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {niftyOpportunities.map((stock, idx) => (
          <div
            key={stock.symbol}
            className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between"
          >
            <div>
              {/* Header: Company & Sector */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-800 dark:text-slate-200 text-xs">
                    #{idx + 1}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-base">
                      {stock.name}
                    </h3>
                    <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2 mt-0.5">
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                        {stock.symbol}
                      </span>
                      <span>•</span>
                      <span>{stock.sector}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-base font-bold text-slate-900 dark:text-white">
                    {formatCurrency(stock.currentPrice, currency, numberFormat)}
                  </div>
                  <span
                    className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full mt-1 ${
                      stock.riskLevel === 'Low'
                        ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                        : stock.riskLevel === 'Moderate'
                        ? 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300'
                        : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                    }`}
                  >
                    {stock.riskLevel} Risk
                  </span>
                </div>
              </div>

              {/* Valuation Metrics Grid */}
              <div className="grid grid-cols-4 gap-2 my-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/80 text-center">
                <div>
                  <div className="text-[10px] text-slate-400">P/E Ratio</div>
                  <div className="text-xs font-bold text-slate-800 dark:text-white mt-0.5">
                    {stock.peRatio}x
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400">P/B Ratio</div>
                  <div className="text-xs font-bold text-slate-800 dark:text-white mt-0.5">
                    {stock.pbRatio}x
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400">ROE</div>
                  <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                    {stock.roe}%
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400">52W Low/High</div>
                  <div className="text-[11px] font-bold text-slate-800 dark:text-white mt-0.5 truncate">
                    ₹{stock.low52} - {stock.high52}
                  </div>
                </div>
              </div>

              {/* Rationale & Risks */}
              <div className="space-y-2.5 text-xs">
                <div className="p-3 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40">
                  <div className="font-semibold text-emerald-800 dark:text-emerald-300 mb-0.5">
                    Why Consider for Long-Term Portfolio:
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {stock.whyConsider}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40">
                  <div className="font-semibold text-rose-800 dark:text-rose-300 mb-0.5">
                    Key Risks & Watchpoints:
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {stock.risks}
                  </p>
                </div>
              </div>
            </div>

            {/* Footer with Horizon & Add Button */}
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 text-slate-500">
                <Clock size={13} />
                <span>Horizon: {stock.researchHorizon}</span>
              </div>
              <button
                onClick={() => setIsAddInvestmentOpen(true)}
                className="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline flex items-center gap-1"
              >
                Track in Portfolio <ChevronRight size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
