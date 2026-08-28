import React, { useState } from 'react';
import {
  IndianRupee,
  TrendingUp,
  Plus,
  Trash2,
  Edit2,
  ShieldCheck,
  Building,
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { useFinance } from '../context/FinanceContext';
import { NetWorthItem } from '../types';
import { formatCurrency, formatIndianNumber } from '../utils/formatters';

export const NetWorthView: React.FC = () => {
  const {
    netWorthItems,
    addNetWorthItem,
    updateNetWorthItem,
    deleteNetWorthItem,
    totalAssets,
    totalLiabilities,
    netWorth,
    currency,
    numberFormat,
  } = useFinance();

  const [isAdding, setIsAdding] = useState(false);
  const [newItemName, setNewItemName] = useState('');
  const [newItemType, setNewItemType] = useState<'asset' | 'liability'>('asset');
  const [newItemCategory, setNewItemCategory] = useState('Bank accounts');
  const [newItemValue, setNewItemValue] = useState<number>(50000);

  const assetsList = netWorthItems.filter(i => i.type === 'asset');
  const liabilitiesList = netWorthItems.filter(i => i.type === 'liability');

  const assetCategories = ['Bank accounts', 'Stocks', 'Mutual Funds', 'Gold & SGBs', 'Real Estate', 'EPF / PPF', 'Cash'];
  const liabilityCategories = ['Home Loan', 'Auto Loan', 'Education Loan', 'Credit Card Dues', 'Personal Loan'];

  // Historical progression mockup
  const netWorthHistory = [
    { period: 'Jan 26', netWorth: 1820000, assets: 2200000, liabilities: 380000 },
    { period: 'Mar 26', netWorth: 1940000, assets: 2300000, liabilities: 360000 },
    { period: 'May 26', netWorth: 2050000, assets: 2390000, liabilities: 340000 },
    { period: 'Jul 26', netWorth: 2180000, assets: 2500000, liabilities: 320000 },
    { period: 'Aug 26 (Now)', netWorth: netWorth, assets: totalAssets, liabilities: totalLiabilities },
  ];

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName) return;
    addNetWorthItem({
      name: newItemName,
      type: newItemType,
      category: newItemCategory,
      value: Number(newItemValue),
    });
    setNewItemName('');
    setIsAdding(false);
  };

  const debtToAssetRatio = totalAssets > 0 ? Number(((totalLiabilities / totalAssets) * 100).toFixed(1)) : 0;

  return (
    <div className="space-y-6">
      {/* 1. Header & Net Worth Formula Banner */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Total Wealth Statement
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              Net Worth: {formatCurrency(netWorth, currency, numberFormat)}
            </h2>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-2">
              <span className="text-emerald-600 font-semibold">
                Assets: {formatCurrency(totalAssets, currency, numberFormat)}
              </span>
              <span>—</span>
              <span className="text-rose-500 font-semibold">
                Liabilities: {formatCurrency(totalLiabilities, currency, numberFormat)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsAdding(true)}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition-colors flex items-center gap-1.5"
            >
              <Plus size={15} /> Add Asset / Liability
            </button>
          </div>
        </div>

        {/* Health Ratio Bar */}
        <div className="mt-5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <ShieldCheck size={16} className="text-emerald-500" />
            <span className="text-slate-700 dark:text-slate-300">
              Debt-to-Asset Leverage Ratio: <strong>{debtToAssetRatio}%</strong> (Healthy limit is &lt;30%)
            </span>
          </div>
          <span className="text-emerald-600 font-bold">Strong Solvent Balance Sheet</span>
        </div>
      </div>

      {/* 2. Historical Net Worth Trajectory Chart */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Net Worth Growth Trajectory
            </h3>
            <p className="text-xs text-slate-500">Historical accumulation over 2026</p>
          </div>
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            +₹3,60,000 YTD Growth
          </span>
        </div>

        <div className="h-60">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={netWorthHistory} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <XAxis dataKey="period" tick={{ fontSize: 11, fill: '#94A3B8' }} />
              <YAxis
                tick={{ fontSize: 11, fill: '#94A3B8' }}
                tickFormatter={val => `₹${(val / 100000).toFixed(1)}L`}
              />
              <Tooltip
                formatter={(val: any) => formatCurrency(Number(val), currency, numberFormat)}
                contentStyle={{
                  backgroundColor: '#0F172A',
                  borderColor: '#334155',
                  borderRadius: '8px',
                  fontSize: '12px',
                  color: '#FFF',
                }}
              />
              <Line type="monotone" dataKey="netWorth" stroke="#10B981" strokeWidth={3} name="Net Worth" />
              <Line type="monotone" dataKey="assets" stroke="#3B82F6" strokeWidth={1.5} strokeDasharray="3 3" name="Total Assets" />
              <Line type="monotone" dataKey="liabilities" stroke="#F43F5E" strokeWidth={1.5} strokeDasharray="3 3" name="Liabilities" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 3. Assets & Liabilities Breakdown Ledger Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Assets Card */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">Assets & Holdings</h3>
              </div>
              <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                {formatCurrency(totalAssets, currency, numberFormat)}
              </span>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-700/60 max-h-80 overflow-y-auto pr-1">
              {assetsList.map(item => (
                <div key={item.id} className="py-3 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white">{item.name}</div>
                    <div className="text-[11px] text-slate-400">{item.category}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-slate-900 dark:text-white">
                      {formatCurrency(item.value, currency, numberFormat)}
                    </span>
                    <button
                      onClick={() => deleteNetWorthItem(item.id)}
                      className="p-1 text-slate-300 hover:text-rose-500"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Liabilities Card */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">Liabilities & Debts</h3>
              </div>
              <span className="text-xs font-extrabold text-rose-600 dark:text-rose-400">
                {formatCurrency(totalLiabilities, currency, numberFormat)}
              </span>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-700/60 max-h-80 overflow-y-auto pr-1">
              {liabilitiesList.length === 0 ? (
                <div className="py-8 text-center text-slate-400 text-xs">
                  No active debts logged. You are debt-free!
                </div>
              ) : (
                liabilitiesList.map(item => (
                  <div key={item.id} className="py-3 flex items-center justify-between text-xs">
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white">{item.name}</div>
                      <div className="text-[11px] text-slate-400">{item.category}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-rose-600 dark:text-rose-400">
                        {formatCurrency(item.value, currency, numberFormat)}
                      </span>
                      <button
                        onClick={() => deleteNetWorthItem(item.id)}
                        className="p-1 text-slate-300 hover:text-rose-500"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Add Modal */}
      {isAdding && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-200 dark:border-slate-700 text-xs">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">
              Add Balance Sheet Item
            </h3>
            <form onSubmit={handleAddItem} className="space-y-4">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setNewItemType('asset');
                    setNewItemCategory('Bank accounts');
                  }}
                  className={`py-2 rounded-xl border text-center font-bold ${
                    newItemType === 'asset'
                      ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600'
                  }`}
                >
                  Asset (+)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setNewItemType('liability');
                    setNewItemCategory('Home Loan');
                  }}
                  className={`py-2 rounded-xl border text-center font-bold ${
                    newItemType === 'liability'
                      ? 'border-rose-600 bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600'
                  }`}
                >
                  Liability (-)
                </button>
              </div>

              <div>
                <label className="block font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Item Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. HDFC Salary Account, Car Loan"
                  value={newItemName}
                  onChange={e => setNewItemName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Category
                  </label>
                  <select
                    value={newItemCategory}
                    onChange={e => setNewItemCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                  >
                    {(newItemType === 'asset' ? assetCategories : liabilityCategories).map(c => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Value (₹)
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={newItemValue}
                    onChange={e => setNewItemValue(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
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
                  Add Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
