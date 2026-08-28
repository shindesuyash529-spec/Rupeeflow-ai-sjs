import React, { useState, useRef, useEffect } from 'react';
import {
  Menu,
  Bell,
  Plus,
  Calendar,
  ChevronDown,
  CheckCircle2,
  AlertTriangle,
  Info,
  X,
  Sparkles,
  Search,
} from 'lucide-react';
import { useFinance, DateRangeFilter } from '../context/FinanceContext';
import { formatCurrency } from '../utils/formatters';

interface HeaderProps {
  onMenuToggle: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuToggle }) => {
  const {
    currentView,
    dateRange,
    setDateRange,
    customStartDate,
    setCustomStartDate,
    customEndDate,
    setCustomEndDate,
    notifications,
    markNotificationRead,
    clearNotifications,
    setIsAddTransactionOpen,
    setIsAssistantOpen,
    currency,
    setCurrency,
    setCurrentView,
  } = useFinance();

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isDateMenuOpen, setIsDateMenuOpen] = useState(false);
  const [isCurrencyMenuOpen, setIsCurrencyMenuOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const dateRef = useRef<HTMLDivElement>(null);
  const currencyRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  // Close menus on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setIsNotifOpen(false);
      }
      if (dateRef.current && !dateRef.current.contains(event.target as Node)) {
        setIsDateMenuOpen(false);
      }
      if (currencyRef.current && !currencyRef.current.contains(event.target as Node)) {
        setIsCurrencyMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const dateRangeLabels: Record<DateRangeFilter, string> = {
    this_month: 'This Month (Aug 2026)',
    last_month: 'Last Month (Jul 2026)',
    last_3_months: 'Last 3 Months',
    last_6_months: 'Last 6 Months',
    this_year: 'This Year (2026)',
    custom: 'Custom Range',
  };

  const getPageTitle = () => {
    switch (currentView) {
      case 'dashboard':
        return { title: 'Financial Dashboard', subtitle: 'Overview of your wealth, income, and cash flow' };
      case 'expenses':
        return { title: 'Expense Tracker', subtitle: 'Detailed record of every rupee spent' };
      case 'monthly-expense':
        return { title: 'Monthly Breakdown', subtitle: 'Where did your money go this month?' };
      case 'spending-analysis':
        return { title: 'Smart Spending Insights', subtitle: 'AI-assisted analysis to identify optimizations' };
      case 'budget':
        return { title: 'Monthly Budget Planner', subtitle: 'Manage envelope budgets and prevent overspending' };
      case 'investments':
        return { title: 'Investment Portfolio', subtitle: 'Track stocks, mutual funds, gold, and SIP performance' };
      case 'nifty-opportunities':
        return { title: 'Top 5 NIFTY Opportunities', subtitle: 'Educational market insights & analysis' };
      case 'risk-profile':
        return { title: 'Investment Risk Profile', subtitle: 'Discover your investor risk appetite & target asset mix' };
      case 'goals':
        return { title: 'Financial Goals', subtitle: 'Track target milestones and monthly SIP required' };
      case 'emergency-calc':
        return { title: 'Emergency Fund Calculator', subtitle: 'Calculate essential living safety buffer' };
      case 'currency':
        return { title: 'Global Currency Converter', subtitle: 'Live conversion rates against Indian Rupee' };
      case 'net-worth':
        return { title: 'Net Worth Statement', subtitle: 'Total Assets minus Total Liabilities' };
      case 'subscriptions':
        return { title: 'Subscription & Recurring Manager', subtitle: 'Audit active digital subscriptions and bills' };
      case 'calendar':
        return { title: 'Financial Calendar', subtitle: 'Upcoming bill due dates, SIP debits, and EMI schedules' };
      case 'calculators':
        return { title: 'Financial Calculators Suite', subtitle: 'SIP, EMI, Compound Interest, FIRE & Inflation tools' };
      case 'reports':
        return { title: 'Financial Reports & Exports', subtitle: 'Download comprehensive monthly and annual summaries' };
      case 'finance-ai':
        return { title: 'Ask Finance AI', subtitle: 'Interactive financial advisor grounded in your data' };
      case 'settings':
        return { title: 'Settings & Data Backup', subtitle: 'Configure currency, formatting, and data export' };
      default:
        return { title: 'Dashboard', subtitle: 'Financial overview' };
    }
  };

  const pageInfo = getPageTitle();

  return (
    <header className="sticky top-0 z-30 bg-white dark:bg-[#111827] border-b border-[#E5E7EB] dark:border-[#1F2937] transition-colors">
      <div className="px-4 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Left Side: Hamburger & Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuToggle}
            className="lg:hidden p-1.5 rounded-md text-[#6B7280] dark:text-[#9CA3AF] hover:bg-[#F3F4F6] dark:hover:bg-slate-800"
            aria-label="Toggle menu"
          >
            <Menu size={18} />
          </button>

          <div>
            <h1 className="text-lg lg:text-xl font-semibold text-[#111827] dark:text-white tracking-tight leading-none">
              {pageInfo.title}
            </h1>
            <p className="hidden sm:block text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-1 truncate">
              {pageInfo.subtitle}
            </p>
          </div>
        </div>

        {/* Right Side: Filters, Currency, Notifications & CTA */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Date Range Selector Dropdown */}
          <div className="relative" ref={dateRef}>
            <button
              onClick={() => setIsDateMenuOpen(prev => !prev)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#E5E7EB] dark:border-[#374151] bg-white dark:bg-slate-800 hover:bg-[#F9FAFB] dark:hover:bg-slate-700/60 text-xs font-medium text-[#6B7280] dark:text-slate-200 transition-colors shadow-2xs"
            >
              <Calendar size={13} className="text-[#9CA3AF] shrink-0" />
              <span className="hidden md:inline">{dateRangeLabels[dateRange]}</span>
              <span className="md:hidden">Range</span>
              <ChevronDown size={13} className="text-[#9CA3AF]" />
            </button>

            {isDateMenuOpen && (
              <div className="absolute right-0 mt-1.5 w-56 p-1.5 bg-white dark:bg-slate-800 border border-[#E5E7EB] dark:border-[#374151] rounded-xl shadow-lg z-50 text-xs">
                <div className="px-2.5 py-1 text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider">
                  Select Period
                </div>
                {(['this_month', 'last_month', 'last_3_months', 'last_6_months', 'this_year', 'custom'] as DateRangeFilter[]).map(r => (
                  <button
                    key={r}
                    onClick={() => {
                      setDateRange(r);
                      setIsDateMenuOpen(false);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-md font-medium transition-colors ${
                      dateRange === r
                        ? 'bg-[#F3F4F6] dark:bg-slate-700 text-[#111827] dark:text-white font-semibold'
                        : 'text-[#6B7280] dark:text-slate-300 hover:bg-[#F9FAFB] dark:hover:bg-slate-700/60'
                    }`}
                  >
                    {dateRangeLabels[r]}
                  </button>
                ))}

                {dateRange === 'custom' && (
                  <div className="mt-2 pt-2 border-t border-[#E5E7EB] dark:border-slate-700 px-2 space-y-1.5">
                    <div>
                      <label className="text-[10px] text-[#9CA3AF] block mb-0.5">Start Date</label>
                      <input
                        type="date"
                        value={customStartDate}
                        onChange={e => setCustomStartDate(e.target.value)}
                        className="w-full px-2 py-1 text-xs border border-[#E5E7EB] dark:border-slate-700 rounded bg-[#F9FAFB] dark:bg-slate-900 text-[#111827] dark:text-slate-200"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-[#9CA3AF] block mb-0.5">End Date</label>
                      <input
                        type="date"
                        value={customEndDate}
                        onChange={e => setCustomEndDate(e.target.value)}
                        className="w-full px-2 py-1 text-xs border border-[#E5E7EB] dark:border-slate-700 rounded bg-[#F9FAFB] dark:bg-slate-900 text-[#111827] dark:text-slate-200"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Currency Switcher */}
          <div className="relative" ref={currencyRef}>
            <button
              onClick={() => setIsCurrencyMenuOpen(prev => !prev)}
              className="px-2.5 py-1.5 rounded-lg border border-[#E5E7EB] dark:border-[#374151] bg-white dark:bg-slate-800 hover:bg-[#F9FAFB] dark:hover:bg-slate-700 text-xs font-semibold text-[#111827] dark:text-slate-200 flex items-center gap-1 shadow-2xs"
            >
              {currency}
              <ChevronDown size={12} className="text-[#9CA3AF]" />
            </button>
            {isCurrencyMenuOpen && (
              <div className="absolute right-0 mt-1.5 w-28 p-1 bg-white dark:bg-slate-800 border border-[#E5E7EB] dark:border-[#374151] rounded-xl shadow-lg z-50 text-xs">
                {['INR', 'USD', 'EUR', 'GBP', 'AED', 'SGD'].map(curr => (
                  <button
                    key={curr}
                    onClick={() => {
                      setCurrency(curr);
                      setIsCurrencyMenuOpen(false);
                    }}
                    className={`w-full text-left px-2 py-1.5 rounded-md ${
                      currency === curr
                        ? 'bg-[#F3F4F6] dark:bg-slate-700 text-[#111827] dark:text-white font-bold'
                        : 'text-[#6B7280] dark:text-slate-300 hover:bg-[#F9FAFB] dark:hover:bg-slate-700'
                    }`}
                  >
                    {curr}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Intelligent Notifications Bell */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => setIsNotifOpen(prev => !prev)}
              className="relative p-2 rounded-lg text-[#6B7280] dark:text-[#9CA3AF] hover:bg-[#F3F4F6] dark:hover:bg-slate-800 transition-colors"
              aria-label="Notifications"
            >
              <Bell size={17} />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#111827] dark:bg-emerald-400 ring-2 ring-white dark:ring-slate-900" />
              )}
            </button>

            {isNotifOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-800 border border-[#E5E7EB] dark:border-[#374151] rounded-xl shadow-xl z-50 overflow-hidden">
                <div className="p-3.5 border-b border-[#E5E7EB] dark:border-slate-700/60 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[#111827] dark:text-white text-sm">
                      Smart Alerts
                    </span>
                    {unreadCount > 0 && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#EEF2FF] dark:bg-indigo-950 text-[#4338CA] dark:text-indigo-300">
                        {unreadCount} new
                      </span>
                    )}
                  </div>
                  {notifications.length > 0 && (
                    <button
                      onClick={clearNotifications}
                      className="text-xs text-[#9CA3AF] hover:text-[#6B7280] dark:hover:text-slate-200"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                <div className="max-h-80 overflow-y-auto divide-y divide-[#E5E7EB] dark:divide-slate-700/50">
                  {notifications.length === 0 ? (
                    <div className="p-6 text-center text-[#9CA3AF] text-xs">
                      No notifications at this time
                    </div>
                  ) : (
                    notifications.map(n => (
                      <div
                        key={n.id}
                        onClick={() => {
                          markNotificationRead(n.id);
                          if (n.actionView) setCurrentView(n.actionView as any);
                          setIsNotifOpen(false);
                        }}
                        className={`p-3.5 text-xs hover:bg-[#F9FAFB] dark:hover:bg-slate-700/40 cursor-pointer transition-colors ${
                          !n.read ? 'bg-[#EEF2FF]/40 dark:bg-indigo-950/20' : ''
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <div className="mt-0.5 shrink-0">
                            {n.type === 'alert' && <AlertTriangle size={15} className="text-rose-500" />}
                            {n.type === 'warning' && <AlertTriangle size={15} className="text-amber-500" />}
                            {n.type === 'success' && <CheckCircle2 size={15} className="text-emerald-500" />}
                            {n.type === 'info' && <Info size={15} className="text-blue-500" />}
                          </div>
                          <div className="flex-1">
                            <div className="font-semibold text-[#111827] dark:text-white">
                              {n.title}
                            </div>
                            <div className="text-[#6B7280] dark:text-slate-300 mt-0.5 leading-relaxed">
                              {n.message}
                            </div>
                            <div className="text-[10px] text-[#9CA3AF] mt-1">
                              {n.date}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Quick AI Advisor Button */}
          <button
            onClick={() => setIsAssistantOpen(true)}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EEF2FF] dark:bg-indigo-950/60 border border-[#C7D2FE] dark:border-indigo-900 text-[#4338CA] dark:text-indigo-300 text-xs font-semibold hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors"
          >
            <Sparkles size={13} className="text-[#4338CA] dark:text-indigo-400" />
            <span>AI Advisor</span>
          </button>

          {/* Quick Add Expense / Transaction CTA */}
          <button
            onClick={() => setIsAddTransactionOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#111827] hover:bg-black dark:bg-white dark:hover:bg-slate-100 text-white dark:text-[#111827] text-xs font-semibold shadow-xs transition-colors shrink-0"
          >
            <Plus size={14} strokeWidth={2.5} />
            <span>Add Transaction</span>
          </button>
        </div>
      </div>
    </header>
  );
};
