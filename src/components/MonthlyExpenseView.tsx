import React from 'react';
import { motion } from 'motion/react';
import {
  PieChart as PieChartIcon,
  TrendingUp,
  ArrowRight,
  TrendingDown,
  Calendar,
  Layers,
  Sparkles,
  BarChart3,
  Activity,
  CreditCard,
  Target,
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  BarChart,
  Bar,
} from 'recharts';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, formatIndianNumber } from '../utils/formatters';
import { SectionCard } from './common/SectionCard';

export const MonthlyExpenseView: React.FC = () => {
  const {
    filteredTransactions,
    monthlyExpenses,
    monthlyIncome,
    currency,
    numberFormat,
    setCurrentView,
  } = useFinance();

  // Category breakdown
  const categoryMap: Record<string, number> = filteredTransactions
    .filter(t => t.type === 'expense')
    .reduce((acc: Record<string, number>, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const categoryList: Array<{ name: string; amount: number; percentage: number }> = Object.entries(categoryMap)
    .map(([name, amount]) => ({
      name,
      amount: Number(amount),
      percentage: monthlyExpenses > 0 ? Math.round((Number(amount) / monthlyExpenses) * 100) : 0,
    }))
    .sort((a, b) => b.amount - a.amount);

  const COLORS = ['#111827', '#4338CA', '#059669', '#D97706', '#DC2626', '#7C3AED', '#2563EB', '#475569', '#0891B2'];

  // Month-over-month historical comparison
  const monthComparison = [
    { month: 'April', expense: 39000, income: 72000 },
    { month: 'May', expense: 44000, income: 75000 },
    { month: 'June', expense: 40500, income: 74000 },
    { month: 'July', expense: 41900, income: 75000 },
    { month: 'August (Current)', expense: monthlyExpenses, income: monthlyIncome },
  ];

  // Daily expense trend line
  const dailyExpenses = Array.from({ length: 28 }, (_, i) => {
    const day = i + 1;
    const dateStr = `2026-08-${day.toString().padStart(2, '0')}`;
    const dayAmount = filteredTransactions
      .filter(t => t.type === 'expense' && t.date === dateStr)
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      day: `${day} Aug`,
      amount: dayAmount,
    };
  });

  const outflowRatio = monthlyIncome > 0 ? Math.round((monthlyExpenses / monthlyIncome) * 100) : 0;

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* 1. Executive Outflow Summary Header */}
      <SectionCard
        title="Comprehensive Outflow & Capital Allocation Audit"
        subtitle="Discretionary, fixed living commitments, and capital variance review"
        icon={CreditCard}
        actions={
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentView('spending-analysis')}
              className="px-3.5 py-2 rounded-xl bg-[#EEF2FF] dark:bg-indigo-950/60 text-[#4338CA] dark:text-indigo-400 text-xs font-semibold hover:bg-indigo-100 transition-colors flex items-center gap-1.5 shadow-2xs"
            >
              <Sparkles size={13} />
              <span>Smart Analysis</span>
            </button>
            <button
              onClick={() => setCurrentView('budgets')}
              className="px-3.5 py-2 rounded-xl bg-[#111827] dark:bg-white text-white dark:text-[#111827] text-xs font-semibold hover:opacity-90 transition-opacity shadow-2xs"
            >
              Adjust Allocations
            </button>
          </div>
        }
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
          <div className="p-4 rounded-xl bg-[#F9FAFB] dark:bg-slate-800/60 border border-[#E5E7EB] dark:border-[#374151]">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280] dark:text-[#9CA3AF]">
              Aggregate Monthly Outflow
            </div>
            <div className="text-xl sm:text-2xl font-bold text-orange-600 dark:text-orange-400 mt-1">
              {formatCurrency(monthlyExpenses, currency, numberFormat)}
            </div>
            <div className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">
              Across all recorded debit events
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F9FAFB] dark:bg-slate-800/60 border border-[#E5E7EB] dark:border-[#374151]">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280] dark:text-[#9CA3AF]">
              Revenue-to-Expense Outflow Ratio
            </div>
            <div className="text-xl sm:text-2xl font-bold text-[#111827] dark:text-white mt-1">
              {outflowRatio}%
            </div>
            <div className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">
              Of ₹{formatIndianNumber(monthlyIncome)} gross monthly revenue
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F9FAFB] dark:bg-slate-800/60 border border-[#E5E7EB] dark:border-[#374151]">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280] dark:text-[#9CA3AF]">
              Primary Outflow Weight
            </div>
            <div className="text-xl sm:text-2xl font-bold text-[#111827] dark:text-white mt-1">
              {categoryList[0]?.name || 'N/A'} ({categoryList[0]?.percentage || 0}%)
            </div>
            <div className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">
              {formatCurrency(categoryList[0]?.amount || 0, currency, numberFormat)}
            </div>
          </div>
        </div>
      </SectionCard>

      {/* 2. Visual Allocation Donut & Detailed Category Ledger */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        {/* Donut Chart */}
        <SectionCard
          title="Discretionary & Fixed Outflow Breakdown"
          subtitle="Proportional capital distribution by functional area"
          icon={PieChartIcon}
          className="lg:col-span-5"
        >
          <div className="h-60 relative my-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryList}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={3}
                  dataKey="amount"
                >
                  {categoryList.map((_, index) => (
                    <Cell key={`cat-cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val: any) => formatCurrency(Number(val), currency, numberFormat)}
                  contentStyle={{
                    backgroundColor: '#111827',
                    borderColor: '#374151',
                    borderRadius: '10px',
                    fontSize: '12px',
                    color: '#FFF',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[10px] uppercase font-semibold text-[#9CA3AF] tracking-wider">Total</span>
              <span className="text-sm font-bold text-[#111827] dark:text-white">
                {formatCurrency(monthlyExpenses, currency, numberFormat)}
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-[#E5E7EB] dark:border-[#1F2937] text-xs text-[#6B7280] dark:text-[#9CA3AF] text-center">
            Largest discretionary outflow:{' '}
            <strong className="text-[#111827] dark:text-white font-semibold">
              {categoryList[0]?.name || 'N/A'} ({categoryList[0]?.percentage || 0}%)
            </strong>
          </div>
        </SectionCard>

        {/* Category Detailed Proportional Progress Bars */}
        <SectionCard
          title="Category Distribution & Magnitude Matrix"
          subtitle="Exact amounts, proportional shares, and category rankings"
          icon={Layers}
          className="lg:col-span-7"
        >
          <div className="space-y-4 max-h-[340px] overflow-y-auto pr-1 scrollbar-thin">
            {categoryList.map((cat, idx) => {
              const color = COLORS[idx % COLORS.length];
              return (
                <div key={cat.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: color }} />
                      <span className="font-semibold text-[#111827] dark:text-white">{cat.name}</span>
                      <span className="text-[#6B7280] dark:text-[#9CA3AF] font-medium">({cat.percentage}%)</span>
                    </div>
                    <span className="font-bold text-[#111827] dark:text-white">
                      {formatCurrency(cat.amount, currency, numberFormat)}
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[#F3F4F6] dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${cat.percentage}%`, backgroundColor: color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>
      </div>

      {/* 3. Month-over-Month Audit & Daily Velocity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {/* Month-over-Month Historical Outflow */}
        <SectionCard
          title="Month-over-Month Capital Outflow"
          subtitle="Historical monthly expenditure velocity comparison"
          icon={BarChart3}
          badge={
            <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
              Stable Outflow
            </span>
          }
        >
          <div className="h-60 pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthComparison} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} />
                <YAxis
                  tick={{ fontSize: 11, fill: '#9CA3AF' }}
                  tickFormatter={val => `₹${val / 1000}k`}
                />
                <Tooltip
                  formatter={(val: any) => formatCurrency(Number(val), currency, numberFormat)}
                  contentStyle={{
                    backgroundColor: '#111827',
                    borderColor: '#374151',
                    borderRadius: '10px',
                    fontSize: '12px',
                    color: '#FFF',
                  }}
                />
                <Bar dataKey="expense" fill="#F97316" radius={[4, 4, 0, 0]} name="Outflow" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        {/* Daily Spending Velocity */}
        <SectionCard
          title="Daily Expenditure Velocity Rhythm"
          subtitle="Intra-month transaction cadence across August"
          icon={Activity}
        >
          <div className="h-60 pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dailyExpenses} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#9CA3AF' }} interval={4} />
                <YAxis
                  tick={{ fontSize: 11, fill: '#9CA3AF' }}
                  tickFormatter={val => `₹${val / 1000}k`}
                />
                <Tooltip
                  formatter={(val: any) => formatCurrency(Number(val), currency, numberFormat)}
                  contentStyle={{
                    backgroundColor: '#111827',
                    borderColor: '#374151',
                    borderRadius: '10px',
                    fontSize: '12px',
                    color: '#FFF',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="amount"
                  stroke="#10B981"
                  strokeWidth={2.5}
                  dot={{ r: 2 }}
                  activeDot={{ r: 5 }}
                  name="Daily Outflow"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>
      </div>
    </div>
  );
};
