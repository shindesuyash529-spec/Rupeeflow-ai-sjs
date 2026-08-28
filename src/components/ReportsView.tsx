import React from 'react';
import {
  FileText,
  Download,
  Printer,
  Calendar,
  IndianRupee,
  CheckCircle2,
  TrendingUp,
  PieChart as PieChartIcon,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, formatIndianNumber, formatDate, exportToCSV } from '../utils/formatters';

export const ReportsView: React.FC = () => {
  const {
    filteredTransactions,
    monthlyIncome,
    monthlyExpenses,
    monthlySavings,
    savingsRate,
    totalInvested,
    currentInvestmentValue,
    totalInvestmentReturns,
    investmentReturnPercent,
    netWorth,
    totalAssets,
    totalLiabilities,
    financialHealthScore,
    currency,
    numberFormat,
  } = useFinance();

  const handleExportCSV = () => {
    const data = filteredTransactions.map(t => ({
      Date: t.date,
      Title: t.title,
      Type: t.type,
      Category: t.category,
      PaymentMethod: t.paymentMethod,
      Amount: t.amount,
      Notes: t.notes || '',
    }));
    exportToCSV(`rupeeflow_statement_${new Date().toISOString().split('T')[0]}.csv`, data);
  };

  return (
    <div className="space-y-6">
      {/* 1. Header & Actions */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Financial Summary Statement
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
              August 2026 Comprehensive Financial Report
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Official consolidated audit statement of your income, expenses, wealth gains, and net worth balance sheet.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportCSV}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors"
            >
              <Download size={14} /> Export CSV
            </button>
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 dark:bg-emerald-600 text-white text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              <Printer size={14} /> Print / Save PDF
            </button>
          </div>
        </div>
      </div>

      {/* 2. Formal Printable Statement Card */}
      <div className="p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-8 print:p-0 print:border-none">
        {/* Document Top Bar */}
        <div className="flex items-start justify-between border-b border-slate-200 dark:border-slate-700 pb-6">
          <div>
            <div className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold text-sm">
                ₹
              </span>
              RupeeFlow Financial Intelligence
            </div>
            <div className="text-xs text-slate-500 mt-1">
              Account Holder: Primary User • Residence: India
            </div>
          </div>

          <div className="text-right text-xs text-slate-500">
            <div>
              <strong>Statement Period:</strong> August 1, 2026 – August 28, 2026
            </div>
            <div>
              <strong>Generated:</strong> {new Date().toLocaleDateString('en-IN')}
            </div>
            <div>
              <strong>Financial Health:</strong> {financialHealthScore} / 100
            </div>
          </div>
        </div>

        {/* Section 1: Executive Summary Table */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3 uppercase tracking-wider">
            I. Executive Cash Flow Summary
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-700 text-xs">
            <div>
              <span className="text-slate-400">Total Inflow (Income)</span>
              <div className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                {formatCurrency(monthlyIncome, currency, numberFormat)}
              </div>
            </div>
            <div>
              <span className="text-slate-400">Total Outflow (Expenses)</span>
              <div className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                {formatCurrency(monthlyExpenses, currency, numberFormat)}
              </div>
            </div>
            <div>
              <span className="text-slate-400">Net Monthly Savings</span>
              <div className="text-base font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                {formatCurrency(monthlySavings, currency, numberFormat)}
              </div>
            </div>
            <div>
              <span className="text-slate-400">Savings Retention Rate</span>
              <div className="text-base font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                {savingsRate}%
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Wealth & Balance Sheet */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3 uppercase tracking-wider">
            II. Net Worth & Balance Sheet Statement
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-700 text-xs">
            <div>
              <span className="text-slate-400">Total Assets (Liquid + Investments)</span>
              <div className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                {formatCurrency(totalAssets, currency, numberFormat)}
              </div>
            </div>
            <div>
              <span className="text-slate-400">Total Outstanding Liabilities</span>
              <div className="text-base font-bold text-rose-500 mt-0.5">
                {formatCurrency(totalLiabilities, currency, numberFormat)}
              </div>
            </div>
            <div>
              <span className="text-slate-400">Net Worth Surplus</span>
              <div className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400 mt-0.5">
                {formatCurrency(netWorth, currency, numberFormat)}
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Detailed Transactions Roster */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3 uppercase tracking-wider">
            III. Period Transaction Ledger ({filteredTransactions.length} Items)
          </h3>
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden text-xs">
            <table className="w-full text-left">
              <thead className="bg-slate-50 dark:bg-slate-700 text-slate-500 uppercase font-semibold">
                <tr>
                  <th className="py-2.5 px-4">Date</th>
                  <th className="py-2.5 px-4">Description</th>
                  <th className="py-2.5 px-4">Category</th>
                  <th className="py-2.5 px-4">Method</th>
                  <th className="py-2.5 px-4 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {filteredTransactions.slice(0, 10).map(t => (
                  <tr key={t.id}>
                    <td className="py-2.5 px-4 text-slate-600 dark:text-slate-300">{formatDate(t.date)}</td>
                    <td className="py-2.5 px-4 font-medium text-slate-900 dark:text-white">{t.title}</td>
                    <td className="py-2.5 px-4">{t.category}</td>
                    <td className="py-2.5 px-4">{t.paymentMethod}</td>
                    <td className="py-2.5 px-4 text-right font-bold">
                      {t.type === 'income' ? '+' : '-'}
                      {formatCurrency(t.amount, currency, numberFormat)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredTransactions.length > 10 && (
            <div className="text-xs text-slate-400 text-center mt-2">
              ...and {filteredTransactions.length - 10} additional transactions exported in full CSV
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
