import React, { useState } from 'react';
import {
  RefreshCw,
  Plus,
  Trash2,
  Calendar,
  AlertCircle,
  CreditCard,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { RecurringTransaction } from '../types';
import { formatCurrency, formatIndianNumber } from '../utils/formatters';

export const SubscriptionsView: React.FC = () => {
  const { recurring, addRecurring, toggleRecurring, deleteRecurring, currency, numberFormat } = useFinance();

  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newAmount, setNewAmount] = useState<number>(499);
  const [newCategory, setNewCategory] = useState('Subscriptions');
  const [newFrequency, setNewFrequency] = useState<'monthly' | 'yearly' | 'weekly'>('monthly');
  const [newNextDue, setNewNextDue] = useState('2026-09-05');
  const [newPaymentMethod, setNewPaymentMethod] = useState('Auto-Debit');

  const activeSubscriptions = recurring.filter(r => r.active);
  const totalMonthlyBurn = activeSubscriptions.reduce((sum, r) => {
    if (r.frequency === 'monthly') return sum + r.amount;
    if (r.frequency === 'yearly') return sum + Math.round(r.amount / 12);
    if (r.frequency === 'weekly') return sum + r.amount * 4;
    return sum + r.amount;
  }, 0);

  const totalAnnualCost = totalMonthlyBurn * 12;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;
    addRecurring({
      title: newTitle,
      amount: Number(newAmount),
      category: newCategory,
      frequency: newFrequency,
      nextDueDate: newNextDue,
      paymentMethod: newPaymentMethod as any,
      active: true,
    });
    setNewTitle('');
    setIsAdding(false);
  };

  return (
    <div className="space-y-6">
      {/* 1. Header & Burn Rate Metrics */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Recurring Outflow Audit
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
              Subscriptions & Recurring Payments
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              You are currently spending{' '}
              <strong className="text-slate-900 dark:text-white font-bold">
                {formatCurrency(totalMonthlyBurn, currency, numberFormat)}/month
              </strong>{' '}
              ({formatCurrency(totalAnnualCost, currency, numberFormat)} per year) across{' '}
              {activeSubscriptions.length} active recurring commitments.
            </p>
          </div>

          <button
            onClick={() => setIsAdding(true)}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition-colors flex items-center gap-1.5 self-start md:self-auto shrink-0"
          >
            <Plus size={15} /> Add Subscription
          </button>
        </div>
      </div>

      {/* 2. Subscriptions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {recurring.map(sub => (
          <div
            key={sub.id}
            className={`p-5 rounded-2xl bg-white dark:bg-slate-800/90 border shadow-xs flex flex-col justify-between transition-all ${
              sub.active
                ? 'border-slate-200/80 dark:border-slate-800'
                : 'border-slate-200/50 dark:border-slate-800/50 opacity-60'
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                    {sub.category}
                  </span>
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm mt-1.5">
                    {sub.title}
                  </h3>
                </div>

                <div className="text-right">
                  <div className="text-base font-extrabold text-slate-900 dark:text-white">
                    {formatCurrency(sub.amount, currency, numberFormat)}
                  </div>
                  <div className="text-[10px] text-slate-400 capitalize">/{sub.frequency}</div>
                </div>
              </div>

              <div className="mt-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/80 text-xs space-y-1.5">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span className="flex items-center gap-1 text-[11px]">
                    <Calendar size={12} className="text-slate-400" /> Next Due:
                  </span>
                  <strong className="text-slate-900 dark:text-white">{sub.nextDueDate}</strong>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span className="flex items-center gap-1 text-[11px]">
                    <CreditCard size={12} className="text-slate-400" /> Payment:
                  </span>
                  <span>{sub.paymentMethod}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs">
              <button
                onClick={() => toggleRecurring(sub.id)}
                className={`font-semibold text-[11px] ${
                  sub.active
                    ? 'text-amber-600 hover:text-amber-700'
                    : 'text-emerald-600 hover:text-emerald-700'
                }`}
              >
                {sub.active ? 'Pause Subscription' : 'Resume Subscription'}
              </button>

              <button
                onClick={() => deleteRecurring(sub.id)}
                className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
              >
                <Trash2 size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Subscription Modal */}
      {isAdding && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-200 dark:border-slate-700 text-xs">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">
              Add Recurring Subscription / Bill
            </h3>
            <form onSubmit={handleAdd} className="space-y-3.5">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Service / Provider Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Netflix, Spotify, Gym Membership"
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Amount (₹)
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={newAmount}
                    onChange={e => setNewAmount(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Billing Cycle
                  </label>
                  <select
                    value={newFrequency}
                    onChange={e => setNewFrequency(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                  >
                    <option value="monthly">Monthly</option>
                    <option value="yearly">Yearly</option>
                    <option value="weekly">Weekly</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Next Due Date
                  </label>
                  <input
                    type="date"
                    required
                    value={newNextDue}
                    onChange={e => setNewNextDue(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Payment Method
                  </label>
                  <select
                    value={newPaymentMethod}
                    onChange={e => setNewPaymentMethod(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                  >
                    <option value="Auto-Debit">Auto-Debit</option>
                    <option value="Credit Card">Credit Card</option>
                    <option value="UPI AutoPay">UPI AutoPay</option>
                    <option value="Net Banking">Net Banking</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-xs"
                >
                  Save Subscription
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
