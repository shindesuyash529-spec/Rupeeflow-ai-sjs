import React, { useState } from 'react';
import { X, TrendingUp } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { Investment, InvestmentType } from '../../types';

export const AddInvestmentModal: React.FC = () => {
  const { isAddInvestmentOpen, setIsAddInvestmentOpen, addInvestment } = useFinance();

  const [name, setName] = useState('');
  const [type, setType] = useState<InvestmentType>('Mutual Funds');
  const [investedAmount, setInvestedAmount] = useState<string>('');
  const [currentValue, setCurrentValue] = useState<string>('');
  const [sipMonthly, setSipMonthly] = useState<string>('0');
  const [allocationCategory, setAllocationCategory] = useState('Equity');

  if (!isAddInvestmentOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !investedAmount) return;

    const inv = parseFloat(investedAmount);
    const curr = currentValue ? parseFloat(currentValue) : inv;

    addInvestment({
      name,
      type,
      amountInvested: inv,
      currentValue: curr,
      purchaseDate: new Date().toISOString().split('T')[0],
      sector: allocationCategory,
    });

    // Reset
    setName('');
    setInvestedAmount('');
    setCurrentValue('');
    setSipMonthly('0');
    setIsAddInvestmentOpen(false);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-2xl border border-slate-200 dark:border-slate-700 text-xs">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Add Investment Holding
          </h3>
          <button
            onClick={() => setIsAddInvestmentOpen(false)}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Asset Name / Scheme
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Parag Parikh Flexi Cap, Sovereign Gold Bond 2030, Reliance Industries"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Asset Type
              </label>
              <select
                value={type}
                onChange={e => setType(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
              >
                <option value="Mutual Funds">Mutual Fund</option>
                <option value="Stocks">Direct Stock</option>
                <option value="Gold">Gold / SGB</option>
                <option value="PPF">PPF / EPF / FD</option>
                <option value="Other">Other / Crypto</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Asset Class Category
              </label>
              <select
                value={allocationCategory}
                onChange={e => setAllocationCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
              >
                <option value="Equity">Equity</option>
                <option value="Debt">Debt / Fixed Income</option>
                <option value="Gold">Commodities / Gold</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Invested Cost (₹)
              </label>
              <input
                type="number"
                required
                min="1"
                placeholder="₹ 0.00"
                value={investedAmount}
                onChange={e => setInvestedAmount(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white font-bold"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Current Valuation (₹)
              </label>
              <input
                type="number"
                min="1"
                placeholder="Defaults to cost"
                value={currentValue}
                onChange={e => setCurrentValue(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white font-bold"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={() => setIsAddInvestmentOpen(false)}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-xs"
            >
              Add to Portfolio
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
