import React, { useState } from 'react';
import {
  Target,
  Plus,
  Calendar,
  Sparkles,
  CheckCircle2,
  Trash2,
  Edit2,
  ArrowRight,
  TrendingUp,
  Award,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { FinancialGoal } from '../types';
import { formatCurrency, formatIndianNumber, formatDate } from '../utils/formatters';

export const GoalsView: React.FC = () => {
  const { goals, deleteGoal, updateGoal, setIsAddGoalOpen, currency, numberFormat, setCurrentView } = useFinance();

  const [contributeGoalId, setContributeGoalId] = useState<string | null>(null);
  const [contributeAmount, setContributeAmount] = useState<number>(5000);

  const totalTarget = goals.reduce((sum, g) => sum + g.targetAmount, 0);
  const totalCurrent = goals.reduce((sum, g) => sum + g.currentAmount, 0);
  const overallProgress = totalTarget > 0 ? Math.round((totalCurrent / totalTarget) * 100) : 0;

  const handleAddContribution = (goal: FinancialGoal) => {
    const updated = goal.currentAmount + Number(contributeAmount);
    updateGoal(goal.id, { currentAmount: updated });
    setContributeGoalId(null);
  };

  return (
    <div className="space-y-6">
      {/* 1. Overall Goals Summary Banner */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Milestone Progress
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
              Financial Goals & Target Milestones
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Saved{' '}
              <strong className="text-slate-900 dark:text-white">
                {formatCurrency(totalCurrent, currency, numberFormat)}
              </strong>{' '}
              of {formatCurrency(totalTarget, currency, numberFormat)} total goal targets ({overallProgress}% complete)
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentView('emergency-calc')}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
            >
              Emergency Calculator
            </button>
            <button
              onClick={() => setIsAddGoalOpen(true)}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition-colors flex items-center gap-1.5"
            >
              <Plus size={15} /> Add New Goal
            </button>
          </div>
        </div>

        {/* Global Progress Bar */}
        <div className="mt-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span>Overall Target Completion</span>
            <span className="text-emerald-600 dark:text-emerald-400">{overallProgress}%</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-500"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* 2. Goal Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {goals.map(goal => {
          const percent = Math.min(100, Math.round((goal.currentAmount / (goal.targetAmount || 1)) * 100));
          const remaining = Math.max(0, goal.targetAmount - goal.currentAmount);
          const isComplete = percent >= 100;

          return (
            <div
              key={goal.id}
              className={`p-6 rounded-2xl bg-white dark:bg-slate-800/90 border shadow-xs flex flex-col justify-between transition-all ${
                isComplete
                  ? 'border-emerald-300 dark:border-emerald-800 ring-1 ring-emerald-500/20'
                  : 'border-slate-200/80 dark:border-slate-800'
              }`}
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                      {goal.category}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1.5">
                      {goal.title}
                    </h3>
                  </div>

                  {isComplete ? (
                    <span className="p-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600">
                      <Award size={18} />
                    </span>
                  ) : (
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      {percent}%
                    </span>
                  )}
                </div>

                {/* Amounts */}
                <div className="mt-4 flex items-baseline justify-between">
                  <div>
                    <div className="text-lg font-extrabold text-slate-900 dark:text-white">
                      {formatCurrency(goal.currentAmount, currency, numberFormat)}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Target: {formatCurrency(goal.targetAmount, currency, numberFormat)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {formatCurrency(remaining, currency, numberFormat)}
                    </div>
                    <div className="text-[10px] text-slate-400">Remaining</div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-3">
                  <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isComplete ? 'bg-emerald-500' : 'bg-emerald-600'
                      }`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>

                {/* Monthly SIP Required */}
                <div className="mt-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/80 text-xs">
                  <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                    <span>Monthly SIP Needed:</span>
                    <strong className="text-slate-900 dark:text-white">
                      {formatCurrency(goal.monthlyContributionRequired, currency, numberFormat)}/mo
                    </strong>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-1">
                    <Calendar size={12} />
                    <span>Target Date: {goal.targetDate}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs">
                {contributeGoalId === goal.id ? (
                  <div className="flex items-center gap-2 w-full">
                    <input
                      type="number"
                      value={contributeAmount}
                      onChange={e => setContributeAmount(Number(e.target.value))}
                      className="w-full px-2 py-1 border border-slate-200 dark:border-slate-700 rounded bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-xs"
                      placeholder="Amount"
                      autoFocus
                    />
                    <button
                      onClick={() => handleAddContribution(goal)}
                      className="px-2.5 py-1 bg-emerald-600 text-white rounded text-[11px] font-semibold"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setContributeGoalId(null)}
                      className="px-2 py-1 text-slate-400 hover:text-slate-600 text-[11px]"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <>
                    <button
                      onClick={() => setContributeGoalId(goal.id)}
                      className="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline flex items-center gap-1"
                    >
                      + Add Savings
                    </button>

                    <button
                      onClick={() => deleteGoal(goal.id)}
                      className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                      title="Delete goal"
                    >
                      <Trash2 size={13} />
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
