import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Layers,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  Edit2,
  Plus,
  Sliders,
  DollarSign,
  PieChart,
  Sparkles,
  Target,
  ShieldCheck,
  Activity,
  ArrowRight,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, formatIndianNumber } from '../utils/formatters';
import { SectionCard } from './common/SectionCard';

export const BudgetPlannerView: React.FC = () => {
  const {
    categoryBudgets,
    updateBudget,
    filteredTransactions,
    monthlyIncome,
    currency,
    numberFormat,
    setIsAddTransactionOpen,
  } = useFinance();

  const [editingCategory, setEditingCategory] = useState<string | null>(null);
  const [tempAllocated, setTempAllocated] = useState<number>(0);

  // Calculate spent amounts
  const categorySpentMap: Record<string, number> = filteredTransactions
    .filter(t => t.type === 'expense')
    .reduce((acc: Record<string, number>, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const totalBudgeted = categoryBudgets.reduce((sum, b) => sum + b.allocated, 0);
  const totalSpent: number = Object.values(categorySpentMap).reduce((sum: number, v: number) => sum + v, 0);
  const overallPercentage = totalBudgeted > 0 ? Math.min(100, Math.round((totalSpent / totalBudgeted) * 100)) : 0;

  // 50/30/20 benchmark calculation
  const needs50 = monthlyIncome * 0.5;
  const wants30 = monthlyIncome * 0.3;
  const savings20 = monthlyIncome * 0.2;

  const handleStartEdit = (category: string, current: number) => {
    setEditingCategory(category);
    setTempAllocated(current);
  };

  const handleSaveEdit = (category: string) => {
    updateBudget(category, Number(tempAllocated));
    setEditingCategory(null);
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* 1. Envelope Budget Allocation & Utilization Header */}
      <SectionCard
        title="Fiscal Budget Allocations & Variance Control"
        subtitle="Departmental capital caps and real-time outflow tracking"
        icon={Target}
        actions={
          <button
            onClick={() => setIsAddTransactionOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#111827] dark:bg-white text-white dark:text-[#111827] text-xs font-semibold shadow-2xs hover:opacity-90 transition-opacity"
          >
            <Plus size={14} />
            <span>Record Outflow Entry</span>
          </button>
        }
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xl sm:text-2xl font-bold text-[#111827] dark:text-white">
              {formatCurrency(totalSpent, currency, numberFormat)} Disbursed of{' '}
              {formatCurrency(totalBudgeted, currency, numberFormat)} Aggregate Limit
            </div>
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-1">
              Residual capital surplus:{' '}
              <strong className="text-emerald-600 dark:text-emerald-400 font-semibold">
                {formatCurrency(Math.max(0, totalBudgeted - totalSpent), currency, numberFormat)}
              </strong>{' '}
              ({100 - overallPercentage}% of monthly allotment available)
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#F3F4F6] dark:bg-slate-800 text-[#111827] dark:text-slate-200">
              {categoryBudgets.length} Monitored Categories
            </span>
          </div>
        </div>

        {/* Global Progress Bar */}
        <div className="mt-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-medium">
            <span className="text-[#6B7280] dark:text-slate-300">Aggregate Budget Consumption</span>
            <span className={overallPercentage > 95 ? 'text-rose-600 font-bold' : 'text-[#111827] dark:text-white font-bold'}>
              {overallPercentage}%
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-[#F3F4F6] dark:bg-slate-800 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                overallPercentage > 100
                  ? 'bg-rose-500'
                  : overallPercentage > 85
                  ? 'bg-amber-500'
                  : 'bg-[#111827] dark:bg-emerald-400'
              }`}
              style={{ width: `${overallPercentage}%` }}
            />
          </div>
        </div>
      </SectionCard>

      {/* 2. 50/30/20 Financial Framework Benchmark */}
      <SectionCard
        title="50 / 30 / 20 Strategic Allocation Benchmark"
        subtitle={`Institutional capital structure model based on ₹${formatIndianNumber(monthlyIncome)} monthly gross revenue`}
        icon={Sparkles}
        badge={
          <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-[#EEF2FF] dark:bg-indigo-950/60 text-[#4338CA] dark:text-indigo-400 uppercase tracking-wider">
            Wealth Rule
          </span>
        }
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-xs">
          <div className="p-4 rounded-xl bg-[#F9FAFB] dark:bg-slate-800/80 border border-[#E5E7EB] dark:border-[#374151]">
            <div className="font-semibold text-[#6B7280] dark:text-[#9CA3AF] text-[11px] uppercase tracking-wider">
              50% Essential Commitments
            </div>
            <div className="text-lg sm:text-xl font-bold text-[#111827] dark:text-white mt-1">
              {formatCurrency(needs50, currency, numberFormat)}
            </div>
            <div className="text-[11px] text-[#6B7280] dark:text-[#9CA3AF] mt-1">
              Shelter, utilities, groceries, and insurance
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F9FAFB] dark:bg-slate-800/80 border border-[#E5E7EB] dark:border-[#374151]">
            <div className="font-semibold text-[#6B7280] dark:text-[#9CA3AF] text-[11px] uppercase tracking-wider">
              30% Discretionary Outflows
            </div>
            <div className="text-lg sm:text-xl font-bold text-[#111827] dark:text-white mt-1">
              {formatCurrency(wants30, currency, numberFormat)}
            </div>
            <div className="text-[11px] text-[#6B7280] dark:text-[#9CA3AF] mt-1">
              Lifestyle, dining, leisure, and subscriptions
            </div>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50">
            <div className="font-semibold text-emerald-800 dark:text-emerald-300 text-[11px] uppercase tracking-wider">
              20% Capital Compounding & SIPs
            </div>
            <div className="text-lg sm:text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
              {formatCurrency(savings20, currency, numberFormat)}
            </div>
            <div className="text-[11px] text-emerald-700 dark:text-emerald-400/80 mt-1">
              Equities, index funds, debt, and emergency reserves
            </div>
          </div>
        </div>
      </SectionCard>

      {/* 3. Category Envelopes Breakdown Grid */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-20px' }}
        transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1.0] }}
        className="space-y-3"
      >
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <Layers size={16} className="text-[#4338CA] dark:text-indigo-400" />
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6B7280] dark:text-[#9CA3AF]">
              Departmental Category Allocations
            </h2>
          </div>
          <span className="text-[11px] text-[#9CA3AF]">Custom Envelope Limits</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categoryBudgets.map((b, idx) => {
            const spent = categorySpentMap[b.category] || 0;
            const remaining = b.allocated - spent;
            const percent = b.allocated > 0 ? Math.round((spent / b.allocated) * 100) : 0;
            const isOver = spent > b.allocated;
            const isWarning = percent >= 90 && !isOver;
            const isEditing = editingCategory === b.category;

            return (
              <motion.div
                key={b.category}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className={`p-5 rounded-2xl bg-white dark:bg-[#111827] border shadow-2xs transition-all ${
                  isOver
                    ? 'border-rose-300 dark:border-rose-900/60 ring-1 ring-rose-500/20'
                    : isWarning
                    ? 'border-amber-300 dark:border-amber-900/60 ring-1 ring-amber-500/20'
                    : 'border-[#E5E7EB] dark:border-[#1F2937]'
                }`}
              >
                {/* Category Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#111827] dark:bg-white" />
                    <h4 className="font-bold text-[#111827] dark:text-white text-sm">
                      {b.category}
                    </h4>
                  </div>

                  {/* Status Badges */}
                  {isOver && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300">
                      <AlertTriangle size={11} />
                      Variance Breached
                    </span>
                  )}
                  {isWarning && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
                      <AlertTriangle size={11} />
                      &gt;90% Capacity
                    </span>
                  )}
                  {!isOver && !isWarning && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400">
                      Optimal
                    </span>
                  )}
                </div>

                {/* Amount Numbers */}
                <div className="mt-3 flex items-baseline justify-between">
                  <div>
                    <div className="text-lg font-bold text-[#111827] dark:text-white">
                      {formatCurrency(spent, currency, numberFormat)}
                    </div>
                    <div className="text-[11px] text-[#6B7280] dark:text-[#9CA3AF]">
                      of {formatCurrency(b.allocated, currency, numberFormat)} cap
                    </div>
                  </div>

                  <div className="text-right">
                    <div
                      className={`text-sm font-semibold ${
                        isOver ? 'text-rose-600' : 'text-emerald-600 dark:text-emerald-400'
                      }`}
                    >
                      {isOver
                        ? `-${formatCurrency(Math.abs(remaining), currency, numberFormat)}`
                        : formatCurrency(remaining, currency, numberFormat)}
                    </div>
                    <div className="text-[11px] text-[#6B7280] dark:text-[#9CA3AF]">
                      {isOver ? 'Over budget' : 'Remaining buffer'}
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-3">
                  <div className="w-full h-1.5 rounded-full bg-[#F3F4F6] dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isOver
                          ? 'bg-rose-500'
                          : isWarning
                          ? 'bg-amber-500'
                          : 'bg-[#111827] dark:bg-emerald-400'
                      }`}
                      style={{ width: `${Math.min(100, percent)}%` }}
                    />
                  </div>
                </div>

                {/* Inline Edit Budget Limit */}
                <div className="mt-4 pt-3 border-t border-[#E5E7EB] dark:border-[#1F2937] flex items-center justify-between text-xs">
                  {isEditing ? (
                    <div className="flex items-center gap-2 w-full">
                      <input
                        type="number"
                        value={tempAllocated}
                        onChange={e => setTempAllocated(Number(e.target.value))}
                        className="w-full px-2 py-1 border border-[#E5E7EB] dark:border-[#374151] rounded-lg bg-[#F9FAFB] dark:bg-slate-900 text-[#111827] dark:text-white text-xs"
                        autoFocus
                      />
                      <button
                        onClick={() => handleSaveEdit(b.category)}
                        className="px-2.5 py-1 bg-[#111827] dark:bg-white text-white dark:text-[#111827] rounded-lg text-[11px] font-semibold"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingCategory(null)}
                        className="px-2 py-1 text-[#6B7280] dark:text-[#9CA3AF] text-[11px]"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <>
                      <span className="text-[#6B7280] dark:text-[#9CA3AF] text-[11px]">{percent}% utilized</span>
                      <button
                        onClick={() => handleStartEdit(b.category, b.allocated)}
                        className="text-[#111827] dark:text-white hover:underline flex items-center gap-1 font-semibold text-[11px]"
                      >
                        <Edit2 size={11} /> Adjust Cap
                      </button>
                    </>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.section>
    </div>
  );
};
