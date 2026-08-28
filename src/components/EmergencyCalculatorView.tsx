import React, { useState } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  Calculator,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Building,
  HelpCircle,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, formatIndianNumber } from '../utils/formatters';

export const EmergencyCalculatorView: React.FC = () => {
  const { totalBalance, monthlyExpenses, currency, numberFormat, setCurrentView } = useFinance();

  // Monthly expense breakdown inputs
  const [rent, setRent] = useState<number>(22000);
  const [groceries, setGroceries] = useState<number>(8500);
  const [utilities, setUtilities] = useState<number>(3500);
  const [emis, setEmis] = useState<number>(0);
  const [insurance, setInsurance] = useState<number>(2000);
  const [otherEssentials, setOtherEssentials] = useState<number>(4000);

  const totalEssentialMonthly = rent + groceries + utilities + emis + insurance + otherEssentials;

  const target3Months = totalEssentialMonthly * 3;
  const target6Months = totalEssentialMonthly * 6;
  const target12Months = totalEssentialMonthly * 12;

  const currentCoverageMonths =
    totalEssentialMonthly > 0 ? Number((totalBalance / totalEssentialMonthly).toFixed(1)) : 0;
  const progressTo6Months = Math.min(100, Math.round((totalBalance / (target6Months || 1)) * 100));

  return (
    <div className="space-y-6">
      {/* 1. Header Card */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Financial Resilience Buffer
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
              Emergency Fund Safety Calculator
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Calculate your essential monthly survival outflow and ensure your household has an untouchable, liquid cushion to weather job transitions or medical surprises.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs">
              <span className="text-emerald-800 dark:text-emerald-300 font-semibold block">
                Current Liquid Runway
              </span>
              <strong className="text-base text-emerald-600 dark:text-emerald-400">
                {currentCoverageMonths} Months
              </strong>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Inputs & Targets Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Monthly Essential Expenses Input Form */}
        <div className="lg:col-span-6 p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
            Essential Monthly Expenses Breakdown
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            Enter non-negotiable survival expenses (excluding luxury discretionary spend)
          </p>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Housing Rent / Maintenance (₹)
              </label>
              <input
                type="number"
                value={rent}
                onChange={e => setRent(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Food & Groceries (₹)
                </label>
                <input
                  type="number"
                  value={groceries}
                  onChange={e => setGroceries(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Electricity & Utilities (₹)
                </label>
                <input
                  type="number"
                  value={utilities}
                  onChange={e => setUtilities(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Loan EMIs (₹)
                </label>
                <input
                  type="number"
                  value={emis}
                  onChange={e => setEmis(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Health & Term Insurance (₹)
                </label>
                <input
                  type="number"
                  value={insurance}
                  onChange={e => setInsurance(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Other Essentials / Meds (₹)
              </label>
              <input
                type="number"
                value={otherEssentials}
                onChange={e => setOtherEssentials(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
              />
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between font-bold text-sm">
              <span className="text-slate-700 dark:text-slate-300">Total Essential Monthly Burn:</span>
              <span className="text-slate-900 dark:text-white">
                {formatCurrency(totalEssentialMonthly, currency, numberFormat)}
              </span>
            </div>
          </div>
        </div>

        {/* Calculated Emergency Targets */}
        <div className="lg:col-span-6 space-y-4">
          {/* Target Cards */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Target Buffer Milestones
            </h3>

            <div className="space-y-3 text-xs">
              {/* 3 Months */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">3 Months (Minimum)</div>
                  <div className="text-[11px] text-slate-500">Suitable for dual-income salaried households</div>
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {formatCurrency(target3Months, currency, numberFormat)}
                </div>
              </div>

              {/* 6 Months - Standard */}
              <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 flex items-center justify-between">
                <div>
                  <div className="font-bold text-emerald-900 dark:text-emerald-300 flex items-center gap-1.5">
                    6 Months (Gold Standard)
                    <span className="text-[10px] px-1.5 py-0.2 rounded-sm bg-emerald-200 text-emerald-800 font-bold">
                      Recommended
                    </span>
                  </div>
                  <div className="text-[11px] text-emerald-700 dark:text-emerald-400">
                    Comprehensive safety across job and health events
                  </div>
                </div>
                <div className="text-sm font-extrabold text-emerald-700 dark:text-emerald-300">
                  {formatCurrency(target6Months, currency, numberFormat)}
                </div>
              </div>

              {/* 12 Months */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">12 Months (Conservative)</div>
                  <div className="text-[11px] text-slate-500">For freelancers and sole business owners</div>
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {formatCurrency(target12Months, currency, numberFormat)}
                </div>
              </div>
            </div>

            {/* Current Status Progress to 6 Months */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-600 dark:text-slate-300">
                  Progress towards 6-Month Target
                </span>
                <span className="text-emerald-600 dark:text-emerald-400">{progressTo6Months}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                  style={{ width: `${progressTo6Months}%` }}
                />
              </div>
            </div>
          </div>

          {/* Where to Park Emergency Fund in India */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-2">
              Where to Park Your Emergency Fund in India:
            </h4>
            <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                <span>
                  <strong>50% in Bank Sweep-in / Flexi Fixed Deposits:</strong> Earns 6.5 - 7.5% interest with instant ATM card liquidity.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                <span>
                  <strong>30% in Liquid Mutual Funds (T+1 redemption):</strong> High credit quality sovereign & AAA paper (e.g. Parag Parikh Liquid Fund).
                </span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                <span>
                  <strong>20% in Primary Savings Account:</strong> Instant UPI availability for immediate clinic or grocery emergencies.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
