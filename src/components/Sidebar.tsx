import React from 'react';
import {
  LayoutDashboard,
  CreditCard,
  TrendingUp,
  PieChart,
  Target,
  Sparkles,
  ShieldAlert,
  Calendar,
  FileText,
  Calculator,
  RefreshCw,
  Landmark,
  Globe,
  Settings,
  HelpCircle,
  Sun,
  Moon,
  ChevronLeft,
  ChevronRight,
  IndianRupee,
  Layers,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { ViewType } from '../types';
import { formatCurrency } from '../utils/formatters';

interface NavItem {
  id: ViewType;
  label: string;
  icon: React.ElementType;
  badge?: string;
}

export const Sidebar: React.FC<{
  collapsed: boolean;
  setCollapsed: (val: boolean | ((prev: boolean) => boolean)) => void;
  mobileOpen: boolean;
  setMobileOpen: (val: boolean) => void;
}> = ({ collapsed, setCollapsed, mobileOpen, setMobileOpen }) => {
  const {
    currentView,
    setCurrentView,
    totalBalance,
    financialHealthScore,
    currency,
    numberFormat,
    darkMode,
    setDarkMode,
    setIsLandingPage,
  } = useFinance();

  const mainNavItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'expenses', label: 'Expenses', icon: CreditCard },
    { id: 'monthly-expense', label: 'Monthly Breakdown', icon: PieChart },
    { id: 'budget', label: 'Budget Planner', icon: Layers },
    { id: 'spending-analysis', label: 'Spending Insights', icon: Sparkles },
    { id: 'investments', label: 'Investments', icon: TrendingUp },
    { id: 'nifty-opportunities', label: 'NIFTY Top 5', icon: Landmark, badge: 'Live' },
    { id: 'risk-profile', label: 'Risk Profile', icon: ShieldAlert },
    { id: 'goals', label: 'Financial Goals', icon: Target },
    { id: 'net-worth', label: 'Net Worth', icon: IndianRupee },
    { id: 'subscriptions', label: 'Subscriptions', icon: RefreshCw },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'calculators', label: 'Calculators', icon: Calculator },
    { id: 'currency', label: 'Currency', icon: Globe },
    { id: 'reports', label: 'Reports', icon: FileText },
  ];

  const handleNavClick = (view: ViewType) => {
    setCurrentView(view);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 flex flex-col bg-white dark:bg-[#111827] border-r border-[#E5E7EB] dark:border-[#1F2937] transition-all duration-300 ease-in-out ${
          collapsed ? 'w-20' : 'w-64'
        } ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        {/* Brand Header */}
        <div className="h-16 px-5 flex items-center justify-between border-b border-[#E5E7EB] dark:border-[#1F2937]">
          <button
            onClick={() => handleNavClick('dashboard')}
            className="flex items-center gap-2.5 text-left focus:outline-hidden"
          >
            <div className="w-8 h-8 rounded-lg bg-[#111827] dark:bg-white flex items-center justify-center text-white dark:text-[#111827] font-bold text-base shadow-xs shrink-0">
              ₹
            </div>
            {!collapsed && (
              <div className="overflow-hidden">
                <div className="font-semibold text-[#111827] dark:text-white tracking-tight text-base flex items-center gap-1.5">
                  RupeeFlow
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#F3F4F6] dark:bg-slate-800 text-[#4338CA] dark:text-indigo-400 font-bold uppercase tracking-wider">
                    PRO
                  </span>
                </div>
                <div className="text-[11px] text-[#6B7280] dark:text-[#9CA3AF] truncate">
                  Personal Finance & Wealth
                </div>
              </div>
            )}
          </button>

          <button
            onClick={() => setCollapsed(prev => !prev)}
            className="hidden lg:flex items-center justify-center w-7 h-7 rounded-md text-[#9CA3AF] hover:text-[#111827] dark:hover:text-white hover:bg-[#F3F4F6] dark:hover:bg-slate-800 transition-colors"
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
          </button>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1 scrollbar-thin">
          <div className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider px-3 py-1">
            {!collapsed && 'Menu'}
          </div>

          {mainNavItems.map(item => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-colors relative ${
                  isActive
                    ? 'bg-[#F3F4F6] dark:bg-slate-800 text-[#111827] dark:text-white'
                    : 'text-[#6B7280] dark:text-[#9CA3AF] hover:bg-[#F9FAFB] dark:hover:bg-slate-800/60 hover:text-[#111827] dark:hover:text-white'
                } ${collapsed ? 'justify-center px-0' : ''}`}
                title={collapsed ? item.label : undefined}
              >
                {isActive && !collapsed ? (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#111827] dark:bg-emerald-400 shrink-0" />
                ) : (
                  <Icon size={16} className={`shrink-0 ${isActive ? 'text-[#111827] dark:text-white' : 'text-[#9CA3AF]'}`} />
                )}
                {!collapsed && <span className="truncate">{item.label}</span>}
                {!collapsed && item.badge && (
                  <span className="ml-auto text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/60">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Health Score Mini Widget (Clean Minimalism) */}
        {!collapsed && (
          <div className="p-3 border-t border-[#E5E7EB] dark:border-[#1F2937]">
            <div className="p-3 bg-[#EEF2FF] dark:bg-indigo-950/30 rounded-xl border border-[#C7D2FE] dark:border-indigo-900/50">
              <div className="text-[10px] text-[#4338CA] dark:text-indigo-300 uppercase font-bold tracking-wider mb-1 flex items-center justify-between">
                <span>Health Score</span>
                <span className="text-[9px] font-normal opacity-70">Calculated</span>
              </div>
              <div className="text-xl font-bold text-[#1E1B4B] dark:text-white">
                {financialHealthScore} <span className="text-xs font-normal text-[#6B7280] dark:text-[#9CA3AF]">/ 100</span>
              </div>
              <div className="w-full bg-[#C7D2FE] dark:bg-indigo-950 h-1.5 rounded-full mt-2 overflow-hidden">
                <div
                  className="bg-[#4338CA] dark:bg-indigo-400 h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, financialHealthScore)}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="p-3 border-t border-[#E5E7EB] dark:border-[#1F2937] space-y-1">
          {/* Ask AI quick nav */}
          <button
            onClick={() => handleNavClick('finance-ai')}
            className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              currentView === 'finance-ai'
                ? 'bg-[#111827] text-white dark:bg-white dark:text-[#111827]'
                : 'text-[#4338CA] dark:text-indigo-400 hover:bg-[#EEF2FF] dark:hover:bg-indigo-950/40'
            } ${collapsed ? 'justify-center px-0' : ''}`}
            title="Finance AI Assistant"
          >
            <Sparkles size={16} className="shrink-0" />
            {!collapsed && <span>Ask Finance AI</span>}
          </button>

          {/* Settings Nav */}
          <button
            onClick={() => handleNavClick('settings')}
            className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              currentView === 'settings'
                ? 'bg-[#F3F4F6] dark:bg-slate-800 text-[#111827] dark:text-white'
                : 'text-[#6B7280] dark:text-[#9CA3AF] hover:bg-[#F9FAFB] dark:hover:bg-slate-800/60'
            } ${collapsed ? 'justify-center px-0' : ''}`}
            title="Settings"
          >
            <Settings size={16} className="shrink-0" />
            {!collapsed && <span>Settings</span>}
          </button>

          {/* Dark Mode Toggle & Landing Page Switch */}
          <div className={`flex items-center pt-1.5 ${collapsed ? 'flex-col gap-2' : 'justify-between'}`}>
            <button
              onClick={() => setDarkMode(prev => !prev)}
              className="flex items-center gap-2 p-1.5 rounded-md text-[#6B7280] hover:text-[#111827] dark:text-[#9CA3AF] dark:hover:text-white hover:bg-[#F3F4F6] dark:hover:bg-slate-800 text-xs font-medium"
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? <Sun size={15} /> : <Moon size={15} />}
              {!collapsed && <span>{darkMode ? 'Light' : 'Dark'}</span>}
            </button>

            {!collapsed && (
              <button
                onClick={() => setIsLandingPage(true)}
                className="text-xs text-[#9CA3AF] hover:text-[#6B7280] dark:hover:text-white transition-colors"
                title="View Product Landing Page"
              >
                Landing
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
};
