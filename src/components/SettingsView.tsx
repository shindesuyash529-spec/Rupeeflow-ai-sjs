import React, { useRef, useState } from 'react';
import {
  Settings,
  Download,
  Upload,
  RefreshCw,
  Trash2,
  ShieldCheck,
  Globe,
  Sun,
  Moon,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

export const SettingsView: React.FC = () => {
  const {
    currency,
    setCurrency,
    numberFormat,
    setNumberFormat,
    darkMode,
    setDarkMode,
    resetToSampleData,
    clearAllUserData,
    exportDataJSON,
    importDataJSON,
  } = useFinance();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importStatus, setImportStatus] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = event => {
      const content = event.target?.result as string;
      const success = importDataJSON(content);
      if (success) {
        setImportStatus('Data backup successfully restored!');
      } else {
        setImportStatus('Failed to parse backup JSON file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      {/* 1. Header Card */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
          Preferences & Storage
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
          Settings & Local Data Management
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-2xl leading-relaxed">
          Configure currency displays, number formatting conventions, visual themes, and local JSON backups.
        </p>
      </div>

      {/* 2. Display & Currency Settings */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-6">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
          Regional & Display Preferences
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {/* Currency */}
          <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40 space-y-2">
            <label className="block font-semibold text-slate-700 dark:text-slate-300">
              Primary Currency
            </label>
            <select
              value={currency}
              onChange={e => setCurrency(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-semibold"
            >
              <option value="INR">INR (₹ - Indian Rupee)</option>
              <option value="USD">USD ($ - US Dollar)</option>
              <option value="EUR">EUR (€ - Euro)</option>
              <option value="GBP">GBP (£ - British Pound)</option>
              <option value="AED">AED (د.إ - UAE Dirham)</option>
              <option value="SGD">SGD (S$ - Singapore Dollar)</option>
            </select>
            <span className="text-[10px] text-slate-400 block">Applied across all charts and ledger tables</span>
          </div>

          {/* Number Formatting */}
          <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40 space-y-2">
            <label className="block font-semibold text-slate-700 dark:text-slate-300">
              Number Scale Format
            </label>
            <select
              value={numberFormat}
              onChange={e => setNumberFormat(e.target.value as any)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-semibold"
            >
              <option value="indian">Indian System (₹1,00,000 / Lakhs & Crores)</option>
              <option value="international">International System (100,000 / Millions)</option>
            </select>
            <span className="text-[10px] text-slate-400 block">Matches standard Indian banking statements</span>
          </div>

          {/* Theme */}
          <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40 space-y-2">
            <label className="block font-semibold text-slate-700 dark:text-slate-300">
              Appearance Theme
            </label>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setDarkMode(false)}
                className={`flex-1 py-2 rounded-xl border text-center font-semibold flex items-center justify-center gap-1.5 ${
                  !darkMode
                    ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600'
                }`}
              >
                <Sun size={14} /> Light
              </button>
              <button
                onClick={() => setDarkMode(true)}
                className={`flex-1 py-2 rounded-xl border text-center font-semibold flex items-center justify-center gap-1.5 ${
                  darkMode
                    ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600'
                }`}
              >
                <Moon size={14} /> Dark
              </button>
            </div>
            <span className="text-[10px] text-slate-400 block">High contrast accessibility compliant</span>
          </div>
        </div>
      </div>

      {/* 3. Data Backup, Export & Restore */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4 text-xs">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
          Data Portability & Local Storage
        </h3>
        <p className="text-slate-500 leading-relaxed">
          Your financial ledger is saved locally in your browser's private storage. You can export a JSON backup file anytime or restore it on another device without requiring third-party cloud trackers.
        </p>

        {importStatus && (
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
            <CheckCircle2 size={16} />
            <span>{importStatus}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            onClick={exportDataJSON}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 dark:bg-emerald-600 text-white font-semibold shadow-xs hover:opacity-90"
          >
            <Download size={14} /> Download JSON Backup
          </button>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".json"
            className="hidden"
          />

          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold hover:bg-slate-50 dark:hover:bg-slate-700"
          >
            <Upload size={14} /> Restore from JSON Backup
          </button>

          <button
            onClick={() => {
              if (window.confirm('Reset all transactions and portfolio to default sample Indian data?')) {
                resetToSampleData();
              }
            }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold hover:bg-slate-50 dark:hover:bg-slate-700"
          >
            <RefreshCw size={14} /> Reset to Sample Data
          </button>
        </div>
      </div>

      {/* 4. Privacy & Security Assurance */}
      <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 flex items-start gap-4 text-xs">
        <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
          <ShieldCheck size={20} />
        </div>
        <div>
          <h4 className="font-bold text-slate-900 dark:text-white text-sm">
            Bank-Grade Privacy & Offline-First Architecture
          </h4>
          <p className="text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
            RupeeFlow runs client-side inside your browser sandbox. Your transactions, account balances, and net worth data never leave your device unless you explicitly interact with the server-side AI Financial Assistant for query advice.
          </p>
        </div>
      </div>
    </div>
  );
};
