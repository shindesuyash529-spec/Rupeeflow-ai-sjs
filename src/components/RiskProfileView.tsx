import React, { useState } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  Shield,
  CheckCircle2,
  PieChart as PieChartIcon,
  TrendingUp,
  ArrowRight,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { useFinance } from '../context/FinanceContext';
import { RiskProfileAnswers } from '../types';

export const RiskProfileView: React.FC = () => {
  const { riskProfile, saveRiskProfile, setCurrentView } = useFinance();

  const [answers, setAnswers] = useState<RiskProfileAnswers>({
    ageRange: '25 - 35',
    investmentHorizon: '5 - 7 Years',
    riskTolerance: 'Moderate',
    experienceLevel: 'Moderate',
    incomeStability: 'Stable Salary',
    primaryGoal: 'Wealth Accumulation',
    emergencyFundReady: 'Yes (6+ Months)',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveRiskProfile(answers);
    setSubmitted(true);
  };

  // Pie chart data for current suggested allocation
  const allocationData = riskProfile
    ? [
        { name: 'Equity & Stocks', value: riskProfile.suggestedAllocation.equity, color: '#10B981' },
        { name: 'Mutual Funds', value: riskProfile.suggestedAllocation.mutualFunds, color: '#3B82F6' },
        { name: 'Gold / SGBs', value: riskProfile.suggestedAllocation.gold, color: '#F59E0B' },
        { name: 'Fixed Income & PPF', value: riskProfile.suggestedAllocation.fixedIncome, color: '#8B5CF6' },
      ]
    : [];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Asset Allocation & Suitability
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
              Investor Risk Profile Assessment
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Determine your optimal asset mix based on your age, time horizon, financial obligations, and psychological comfort with market volatility.
            </p>
          </div>

          {riskProfile && (
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200">
              <ShieldCheck size={16} className="text-emerald-500" />
              <span>Current Profile: {riskProfile.type}</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Grid: Form + Result Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Questionnaire Form */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
            7-Question Risk Assessment
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {/* 1. Age Range */}
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                1. What is your age bracket?
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {['< 25', '25 - 35', '36 - 50', '50+'].map(val => (
                  <button
                    type="button"
                    key={val}
                    onClick={() => setAnswers({ ...answers, ageRange: val })}
                    className={`py-2 px-3 rounded-xl border text-center font-medium transition-colors ${
                      answers.ageRange === val
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Investment Horizon */}
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                2. How long do you intend to stay invested before needing these funds?
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {['< 2 Years', '2 - 5 Years', '5 - 7 Years', '7+ Years'].map(val => (
                  <button
                    type="button"
                    key={val}
                    onClick={() => setAnswers({ ...answers, investmentHorizon: val })}
                    className={`py-2 px-3 rounded-xl border text-center font-medium transition-colors ${
                      answers.investmentHorizon === val
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Reaction to Market Volatility */}
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                3. If the stock market drops 20% in a month, how do you typically react?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { label: 'Panic & Sell (Low Risk)', val: 'Low' },
                  { label: 'Hold Patiently (Moderate)', val: 'Moderate' },
                  { label: 'Buy More Discounted (High)', val: 'High' },
                ].map(item => (
                  <button
                    type="button"
                    key={item.val}
                    onClick={() => setAnswers({ ...answers, riskTolerance: item.val })}
                    className={`py-2 px-3 rounded-xl border text-center font-medium transition-colors ${
                      answers.riskTolerance === item.val
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Experience Level */}
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                4. What is your market experience level?
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['Beginner (FDs only)', 'Moderate (Mutual Funds)', 'Experienced (Direct Stocks)'].map(val => (
                  <button
                    type="button"
                    key={val}
                    onClick={() => setAnswers({ ...answers, experienceLevel: val })}
                    className={`py-2 px-3 rounded-xl border text-center font-medium transition-colors ${
                      answers.experienceLevel === val
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

            {/* 5. Income Stability */}
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                5. How predictable is your primary income stream?
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['Stable Corporate Salary', 'Business / Variable', 'Freelance / Irregular'].map(val => (
                  <button
                    type="button"
                    key={val}
                    onClick={() => setAnswers({ ...answers, incomeStability: val })}
                    className={`py-2 px-3 rounded-xl border text-center font-medium transition-colors ${
                      answers.incomeStability === val
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

            {/* 6. Primary Goal */}
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                6. What is your primary objective?
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['Capital Preservation', 'Wealth Accumulation', 'Aggressive Growth'].map(val => (
                  <button
                    type="button"
                    key={val}
                    onClick={() => setAnswers({ ...answers, primaryGoal: val })}
                    className={`py-2 px-3 rounded-xl border text-center font-medium transition-colors ${
                      answers.primaryGoal === val
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

            {/* 7. Emergency Buffer */}
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                7. Do you have a 6-month liquid emergency fund in place?
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['Yes (6+ Months)', 'Partially (2-3 Months)', 'No (Working on it)'].map(val => (
                  <button
                    type="button"
                    key={val}
                    onClick={() => setAnswers({ ...answers, emergencyFundReady: val })}
                    className={`py-2 px-3 rounded-xl border text-center font-medium transition-colors ${
                      answers.emergencyFundReady === val
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-xs transition-colors"
            >
              Calculate My Asset Allocation Mix
            </button>
          </form>
        </div>

        {/* Classification Result & Allocation View */}
        <div className="lg:col-span-5 space-y-6">
          {riskProfile ? (
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wider">
                    Recommended Model
                  </span>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                    {riskProfile.type} Investor
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-1">
                  {riskProfile.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  {riskProfile.description}
                </p>
              </div>

              {/* Target Allocation Donut */}
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-2">
                  Target Portfolio Allocation
                </h4>
                <div className="h-44 relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={allocationData}
                        cx="50%"
                        cy="50%"
                        innerRadius={45}
                        outerRadius={70}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {allocationData.map((item, idx) => (
                          <Cell key={`mix-cell-${idx}`} fill={item.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(val: any) => `${val}%`}
                        contentStyle={{
                          backgroundColor: '#0F172A',
                          borderColor: '#334155',
                          borderRadius: '8px',
                          fontSize: '12px',
                          color: '#FFF',
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-[10px] text-slate-400">Profile</span>
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      {riskProfile.type}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs mt-2">
                  {allocationData.map(a => (
                    <div key={a.name} className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: a.color }} />
                      <span className="text-slate-600 dark:text-slate-300">
                        {a.name} ({a.value}%)
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Indian Financial Instruments */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-700/60">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-2">
                  Recommended Vehicles for your Mix:
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                  {riskProfile.recommendedVehicles.map((rec, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle2 size={13} className="text-emerald-500 shrink-0" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => setCurrentView('investments')}
                className="w-full py-2 rounded-xl bg-slate-900 dark:bg-emerald-600 text-white text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                Go to Investment Portfolio
              </button>
            </div>
          ) : (
            <div className="p-12 text-center rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 text-slate-400 text-xs">
              Complete the questionnaire on the left to see your personalized investor classification and target portfolio allocation.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
