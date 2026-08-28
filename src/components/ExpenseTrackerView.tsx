import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  Search,
  ArrowUpDown,
  Plus,
  Download,
  Trash2,
  Edit2,
  CreditCard,
  Printer,
  Receipt,
  Filter,
  CheckCircle2,
  DollarSign,
  Calendar,
  Layers,
  ArrowUpRight,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { Transaction, PaymentMethod } from '../types';
import { formatCurrency, formatDate, exportToCSV } from '../utils/formatters';
import { SectionCard } from './common/SectionCard';

export const ExpenseTrackerView: React.FC = () => {
  const {
    filteredTransactions,
    deleteTransaction,
    updateTransaction,
    setIsAddTransactionOpen,
    currency,
    numberFormat,
    categoryBudgets,
  } = useFinance();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('All');
  const [sortField, setSortField] = useState<'date' | 'amount'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);

  // Categories list
  const allCategories = useMemo(() => {
    const set = new Set(categoryBudgets.map(b => b.category));
    filteredTransactions.forEach(t => set.add(t.category));
    return ['All', ...Array.from(set)];
  }, [categoryBudgets, filteredTransactions]);

  const paymentMethods = ['All', 'UPI', 'Credit Card', 'Debit Card', 'Net Banking', 'Cash', 'Auto-Debit'];

  // Filtered & Sorted Transactions
  const displayedTransactions = useMemo(() => {
    return filteredTransactions
      .filter(t => {
        const matchesSearch =
          t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          t.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (t.notes && t.notes.toLowerCase().includes(searchTerm.toLowerCase()));

        const matchesCategory =
          selectedCategory === 'All' || t.category === selectedCategory;

        const matchesPayment =
          selectedPaymentMethod === 'All' || t.paymentMethod === selectedPaymentMethod;

        return matchesSearch && matchesCategory && matchesPayment;
      })
      .sort((a, b) => {
        if (sortField === 'date') {
          const diff = new Date(b.date).getTime() - new Date(a.date).getTime();
          return sortOrder === 'desc' ? diff : -diff;
        } else {
          return sortOrder === 'desc' ? b.amount - a.amount : a.amount - b.amount;
        }
      });
  }, [filteredTransactions, searchTerm, selectedCategory, selectedPaymentMethod, sortField, sortOrder]);

  const totalFilteredExpenses = useMemo(() => {
    return displayedTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
  }, [displayedTransactions]);

  const totalFilteredInflows = useMemo(() => {
    return displayedTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
  }, [displayedTransactions]);

  const handleExportCSV = () => {
    const exportData = displayedTransactions.map(t => ({
      Date: t.date,
      Description: t.title,
      Type: t.type,
      Category: t.category,
      PaymentMethod: t.paymentMethod,
      Amount: t.amount,
      IsRecurring: t.isRecurring ? 'Yes' : 'No',
      Notes: t.notes || '',
    }));
    exportToCSV(`rupeeflow_transaction_audit_${new Date().toISOString().split('T')[0]}.csv`, exportData);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTx) return;
    updateTransaction(editingTx.id, editingTx);
    setEditingTx(null);
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* 1. Audit Header & Executive Metrics */}
      <SectionCard
        title="Transaction Ledger & Comprehensive Audit"
        subtitle="Institutional log of verified debits, credits, and inter-bank settlements"
        icon={Receipt}
        actions={
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={handleExportCSV}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E5E7EB] dark:border-[#374151] bg-white dark:bg-[#111827] hover:bg-[#F9FAFB] dark:hover:bg-slate-800 text-xs font-semibold text-[#111827] dark:text-white transition-colors shadow-2xs"
            >
              <Download size={14} />
              <span>Export Audit CSV</span>
            </button>

            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E5E7EB] dark:border-[#374151] bg-white dark:bg-[#111827] hover:bg-[#F9FAFB] dark:hover:bg-slate-800 text-xs font-semibold text-[#111827] dark:text-white transition-colors shadow-2xs"
            >
              <Printer size={14} />
              <span>Print Statement</span>
            </button>

            <button
              onClick={() => setIsAddTransactionOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#111827] dark:bg-white text-white dark:text-[#111827] text-xs font-semibold shadow-2xs hover:opacity-90 transition-opacity"
            >
              <Plus size={14} />
              <span>Record Transaction</span>
            </button>
          </div>
        }
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
          <div className="p-4 rounded-xl bg-[#F9FAFB] dark:bg-slate-800/60 border border-[#E5E7EB] dark:border-[#374151]">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280] dark:text-[#9CA3AF]">
              Filtered Total Outflows
            </div>
            <div className="text-xl sm:text-2xl font-bold text-orange-600 dark:text-orange-400 mt-1">
              {formatCurrency(totalFilteredExpenses, currency, numberFormat)}
            </div>
            <div className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">
              {displayedTransactions.filter(t => t.type === 'expense').length} audited debits
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F9FAFB] dark:bg-slate-800/60 border border-[#E5E7EB] dark:border-[#374151]">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280] dark:text-[#9CA3AF]">
              Filtered Inflow Volume
            </div>
            <div className="text-xl sm:text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
              {formatCurrency(totalFilteredInflows, currency, numberFormat)}
            </div>
            <div className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">
              {displayedTransactions.filter(t => t.type === 'income').length} credited items
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F9FAFB] dark:bg-slate-800/60 border border-[#E5E7EB] dark:border-[#374151]">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280] dark:text-[#9CA3AF]">
              Active Audit Scope
            </div>
            <div className="text-xl sm:text-2xl font-bold text-[#111827] dark:text-white mt-1">
              {displayedTransactions.length} Entries
            </div>
            <div className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">
              100% reconciled in local storage
            </div>
          </div>
        </div>
      </SectionCard>

      {/* 2. Audit Filter & Search Panel */}
      <SectionCard
        title="Query & Filter Parameters"
        subtitle="Search by entity, category bucket, settlement protocol, or sort criteria"
        icon={Filter}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search */}
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
            <input
              type="text"
              placeholder="Search description, recipient..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-[#E5E7EB] dark:border-[#374151] bg-[#F9FAFB] dark:bg-slate-800 text-[#111827] dark:text-white focus:outline-hidden focus:ring-1 focus:ring-[#111827] dark:focus:ring-white"
            />
          </div>

          {/* Category Filter */}
          <div>
            <select
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-[#E5E7EB] dark:border-[#374151] bg-[#F9FAFB] dark:bg-slate-800 text-[#111827] dark:text-white focus:outline-hidden focus:ring-1 focus:ring-[#111827] dark:focus:ring-white"
            >
              {allCategories.map(cat => (
                <option key={cat} value={cat}>
                  Category: {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Payment Method Filter */}
          <div>
            <select
              value={selectedPaymentMethod}
              onChange={e => setSelectedPaymentMethod(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-[#E5E7EB] dark:border-[#374151] bg-[#F9FAFB] dark:bg-slate-800 text-[#111827] dark:text-white focus:outline-hidden focus:ring-1 focus:ring-[#111827] dark:focus:ring-white"
            >
              {paymentMethods.map(m => (
                <option key={m} value={m}>
                  Instrument: {m}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Field & Order */}
          <div className="flex items-center gap-2">
            <select
              value={sortField}
              onChange={e => setSortField(e.target.value as any)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-[#E5E7EB] dark:border-[#374151] bg-[#F9FAFB] dark:bg-slate-800 text-[#111827] dark:text-white focus:outline-hidden focus:ring-1 focus:ring-[#111827] dark:focus:ring-white"
            >
              <option value="date">Chronological (Date)</option>
              <option value="amount">Magnitude (Amount)</option>
            </select>
            <button
              onClick={() => setSortOrder(prev => (prev === 'desc' ? 'asc' : 'desc'))}
              className="p-2 rounded-xl border border-[#E5E7EB] dark:border-[#374151] bg-[#F9FAFB] dark:bg-slate-800 text-[#111827] dark:text-slate-300 hover:bg-[#E5E7EB] dark:hover:bg-slate-700 transition-colors shadow-2xs"
              title="Toggle sort direction"
            >
              <ArrowUpDown size={15} />
            </button>
          </div>
        </div>
      </SectionCard>

      {/* 3. Main Transactions Ledger Table */}
      <SectionCard
        title="Ledger Records"
        subtitle={`${displayedTransactions.length} synchronized entries`}
        icon={Layers}
        bodyClassName="p-0"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F9FAFB] dark:bg-slate-800/80 text-[#6B7280] dark:text-[#9CA3AF] uppercase tracking-wider font-semibold border-b border-[#E5E7EB] dark:border-[#374151]">
              <tr>
                <th className="py-3.5 px-4 font-semibold">Value Date</th>
                <th className="py-3.5 px-4 font-semibold">Particulars / Narrative</th>
                <th className="py-3.5 px-4 font-semibold">Category Bucket</th>
                <th className="py-3.5 px-4 font-semibold">Settlement Instrument</th>
                <th className="py-3.5 px-4 font-semibold text-right">Amount</th>
                <th className="py-3.5 px-4 font-semibold text-center">Governance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#374151]">
              {displayedTransactions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-[#9CA3AF]">
                    No ledger entries match your current filter parameters.
                  </td>
                </tr>
              ) : (
                displayedTransactions.map(tx => (
                  <tr
                    key={tx.id}
                    className="hover:bg-[#F9FAFB] dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <td className="py-3.5 px-4 font-medium text-[#6B7280] dark:text-slate-300 whitespace-nowrap">
                      {formatDate(tx.date)}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-[#111827] dark:text-white">
                        {tx.title}
                      </div>
                      {tx.notes && (
                        <div className="text-[11px] text-[#6B7280] dark:text-[#9CA3AF] truncate max-w-xs mt-0.5">
                          {tx.notes}
                        </div>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#F3F4F6] dark:bg-slate-800 text-[#111827] dark:text-slate-300">
                        {tx.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-[#6B7280] dark:text-slate-300 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5">
                        <CreditCard size={13} className="text-[#9CA3AF]" />
                        {tx.paymentMethod}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <span
                        className={`font-semibold ${
                          tx.type === 'income'
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-[#111827] dark:text-white'
                        }`}
                      >
                        {tx.type === 'income' ? '+' : '-'}
                        {formatCurrency(tx.amount, currency, numberFormat)}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => setEditingTx(tx)}
                          className="p-1.5 rounded-lg text-[#9CA3AF] hover:text-[#111827] dark:hover:text-white hover:bg-[#F3F4F6] dark:hover:bg-slate-800 transition-colors"
                          title="Edit transaction particulars"
                        >
                          <Edit2 size={13} />
                        </button>
                        <button
                          onClick={() => deleteTransaction(tx.id)}
                          className="p-1.5 rounded-lg text-[#9CA3AF] hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                          title="Purge transaction"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* Inline Edit Modal */}
      {editingTx && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white dark:bg-[#111827] rounded-2xl p-6 shadow-xl border border-[#E5E7EB] dark:border-[#374151]">
            <h3 className="text-base font-bold text-[#111827] dark:text-white mb-4">
              Edit Transaction Record
            </h3>
            <form onSubmit={handleSaveEdit} className="space-y-4 text-xs">
              <div>
                <label className="block font-medium text-[#6B7280] dark:text-slate-300 mb-1">
                  Particulars / Description
                </label>
                <input
                  type="text"
                  required
                  value={editingTx.title}
                  onChange={e => setEditingTx({ ...editingTx, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#E5E7EB] dark:border-[#374151] bg-[#F9FAFB] dark:bg-slate-800 text-[#111827] dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-[#6B7280] dark:text-slate-300 mb-1">
                    Amount ({currency})
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={editingTx.amount}
                    onChange={e => setEditingTx({ ...editingTx, amount: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-[#E5E7EB] dark:border-[#374151] bg-[#F9FAFB] dark:bg-slate-800 text-[#111827] dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-medium text-[#6B7280] dark:text-slate-300 mb-1">
                    Value Date
                  </label>
                  <input
                    type="date"
                    required
                    value={editingTx.date}
                    onChange={e => setEditingTx({ ...editingTx, date: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#E5E7EB] dark:border-[#374151] bg-[#F9FAFB] dark:bg-slate-800 text-[#111827] dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-[#6B7280] dark:text-slate-300 mb-1">
                    Category Bucket
                  </label>
                  <select
                    value={editingTx.category}
                    onChange={e => setEditingTx({ ...editingTx, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#E5E7EB] dark:border-[#374151] bg-[#F9FAFB] dark:bg-slate-800 text-[#111827] dark:text-white"
                  >
                    {allCategories.filter(c => c !== 'All').map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-[#6B7280] dark:text-slate-300 mb-1">
                    Settlement Instrument
                  </label>
                  <select
                    value={editingTx.paymentMethod}
                    onChange={e => setEditingTx({ ...editingTx, paymentMethod: e.target.value as PaymentMethod })}
                    className="w-full px-3 py-2 rounded-xl border border-[#E5E7EB] dark:border-[#374151] bg-[#F9FAFB] dark:bg-slate-800 text-[#111827] dark:text-white"
                  >
                    {paymentMethods.filter(p => p !== 'All').map(p => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-medium text-[#6B7280] dark:text-slate-300 mb-1">
                  Audit Notes & Annotations
                </label>
                <input
                  type="text"
                  value={editingTx.notes || ''}
                  onChange={e => setEditingTx({ ...editingTx, notes: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#E5E7EB] dark:border-[#374151] bg-[#F9FAFB] dark:bg-slate-800 text-[#111827] dark:text-white"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingTx(null)}
                  className="px-4 py-2 rounded-xl border border-[#E5E7EB] dark:border-[#374151] text-[#6B7280] dark:text-slate-300 hover:bg-[#F9FAFB] dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#111827] dark:bg-white text-white dark:text-[#111827] font-semibold shadow-2xs"
                >
                  Save Modifications
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
