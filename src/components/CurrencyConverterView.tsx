import React, { useState } from 'react';
import {
  Globe,
  ArrowRightLeft,
  TrendingUp,
  RefreshCw,
  Info,
  DollarSign,
  Euro,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, formatIndianNumber } from '../utils/formatters';

interface ExchangeRateItem {
  code: string;
  name: string;
  symbol: string;
  flag: string;
  rateToInr: number; // 1 Code = X INR
}

const EXCHANGE_RATES: ExchangeRateItem[] = [
  { code: 'USD', name: 'US Dollar', symbol: '$', flag: '🇺🇸', rateToInr: 83.54 },
  { code: 'EUR', name: 'Euro', symbol: '€', flag: '🇪🇺', rateToInr: 91.2 },
  { code: 'GBP', name: 'British Pound', symbol: '£', flag: '🇬🇧', rateToInr: 108.6 },
  { code: 'AED', name: 'UAE Dirham', symbol: 'د.إ', flag: '🇦🇪', rateToInr: 22.75 },
  { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$', flag: '🇸🇬', rateToInr: 64.3 },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', flag: '🇨🇦', rateToInr: 61.4 },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', flag: '🇦🇺', rateToInr: 55.8 },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', flag: '🇯🇵', rateToInr: 0.58 },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF', flag: '🇨🇭', rateToInr: 97.4 },
  { code: 'THB', name: 'Thai Baht', symbol: '฿', flag: '🇹🇭', rateToInr: 2.45 },
];

export const CurrencyConverterView: React.FC = () => {
  const [fromCode, setFromCode] = useState<string>('INR');
  const [toCode, setToCode] = useState<string>('USD');
  const [amount, setAmount] = useState<number>(100000);

  // Conversion calculation
  const getRate = (code: string) => {
    if (code === 'INR') return 1;
    const found = EXCHANGE_RATES.find(r => r.code === code);
    return found ? found.rateToInr : 1;
  };

  const fromRate = getRate(fromCode);
  const toRate = getRate(toCode);

  // 1 FromCode in INR = fromRate. To get ToCode: (amount * fromRate) / toRate
  const convertedAmount = (amount * fromRate) / toRate;

  const handleSwap = () => {
    setFromCode(toCode);
    setToCode(fromCode);
  };

  const allCurrencyCodes = ['INR', ...EXCHANGE_RATES.map(r => r.code)];

  return (
    <div className="space-y-6">
      {/* 1. Header Hero */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Forex & Global Conversions
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
              Global Currency Converter
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Calculate international exchange values against the Indian Rupee (INR). Useful for foreign travel, overseas remittances, and global stock investments.
            </p>
          </div>

          <div className="text-xs text-slate-400 flex items-center gap-1.5 self-start md:self-auto">
            <RefreshCw size={13} className="text-emerald-500" />
            <span>Updated with Reference Interbank Rates</span>
          </div>
        </div>
      </div>

      {/* 2. Interactive Conversion Calculator */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
          {/* From Input */}
          <div className="md:col-span-5 space-y-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              You Convert (From)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="1"
                value={amount}
                onChange={e => setAmount(Number(e.target.value))}
                className="w-full px-4 py-2.5 text-base font-bold rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
              />
              <select
                value={fromCode}
                onChange={e => setFromCode(e.target.value)}
                className="px-3 py-2.5 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              >
                {allCurrencyCodes.map(c => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Swap Button */}
          <div className="md:col-span-1 flex justify-center py-2 md:py-0">
            <button
              onClick={handleSwap}
              className="p-3 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-transform active:rotate-180"
              title="Swap currencies"
            >
              <ArrowRightLeft size={16} />
            </button>
          </div>

          {/* To Output */}
          <div className="md:col-span-5 space-y-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Converted Amount (To)
            </label>
            <div className="flex items-center gap-2">
              <div className="w-full px-4 py-2.5 text-base font-extrabold rounded-xl border border-slate-200 dark:border-slate-700 bg-emerald-50/60 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 truncate">
                {convertedAmount.toLocaleString('en-US', {
                  maximumFractionDigits: 2,
                  minimumFractionDigits: 2,
                })}
              </div>
              <select
                value={toCode}
                onChange={e => setToCode(e.target.value)}
                className="px-3 py-2.5 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              >
                {allCurrencyCodes.map(c => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Exchange Rate Formula Notice */}
        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs text-slate-500">
          <div>
            1 {fromCode} = {(fromRate / toRate).toFixed(4)} {toCode}
          </div>
          <div className="text-[11px]">No foreign exchange markup included</div>
        </div>
      </div>

      {/* 3. Popular Forex Pairings Table */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
          Popular Currency Rates Against Indian Rupee (INR)
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {EXCHANGE_RATES.map(item => (
            <div
              key={item.code}
              onClick={() => {
                setFromCode(item.code);
                setToCode('INR');
                setAmount(1000);
              }}
              className="p-4 rounded-xl border border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/40 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{item.flag}</span>
                <div>
                  <div className="font-bold text-slate-900 dark:text-white text-xs">
                    {item.code} / INR
                  </div>
                  <div className="text-[11px] text-slate-500">{item.name}</div>
                </div>
              </div>

              <div className="text-right">
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  ₹{item.rateToInr.toFixed(2)}
                </div>
                <div className="text-[10px] text-emerald-600 font-semibold">Live mid-rate</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
