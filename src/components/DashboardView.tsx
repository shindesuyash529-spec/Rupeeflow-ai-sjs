import React from 'react';
import { motion } from 'motion/react';
import {
  TrendingUp,
  Wallet,
  PiggyBank,
  ArrowUpRight,
  ArrowDownRight,
  CreditCard,
  Target,
  Sparkles,
  Flame,
  ShieldCheck,
  ChevronRight,
  Plus,
  IndianRupee,
  Layers,
  BarChart3,
  PieChart as PieIcon,
  Clock,
  ArrowRight,
  Receipt,
  Activity,
  CheckCircle2,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, formatIndianNumber, formatDate } from '../utils/formatters';
import { SectionCard } from './common/SectionCard';

export const DashboardView: React.FC = () => {
  const {
    totalBalance,
    monthlyIncome,
    monthlyExpenses,
    monthlySavings,
    savingsRate,
    totalInvested,
    currentInvestmentValue,
    totalInvestmentReturns,
    investmentReturnPercent,
    availableBalance,
    netWorth,
    financialHealthScore,
    filteredTransactions,
    categoryBudgets,
    currency,
    numberFormat,
    setCurrentView,
    setIsAddTransactionOpen,
    setIsAddInvestmentOpen,
    setIsAddGoalOpen,
    setIsAssistantOpen,
  } = useFinance();

  // Category spending aggregation
  const categorySpentMap: Record<string, number> = filteredTransactions
    .filter(t => t.type === 'expense')
    .reduce((acc: Record<string, number>, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const categoryChartData: Array<{ name: string; value: number }> = Object.entries(categorySpentMap)
    .map(([name, value]) => ({
      name,
      value: Number(value),
    }))
    .sort((a, b) => b.value - a.value);

  const COLORS = ['#111827', '#4338CA', '#059669', '#D97706', '#DC2626', '#7C3AED', '#2563EB', '#475569'];

  // Monthly cash flow trend data
  const cashFlowData = [
    { month: 'Apr', income: 72000, expenses: 39000, savings: 33000 },
    { month: 'May', income: 75000, expenses: 44000, savings: 31000 },
    { month: 'Jun', income: 74000, expenses: 40500, savings: 33500 },
    { month: 'Jul', income: 75000, expenses: 41900, savings: 33100 },
    { month: 'Aug (Current)', income: monthlyIncome, expenses: monthlyExpenses, savings: monthlySavings },
  ];

  const recentTransactions = filteredTransactions.slice(0, 6);

  const metricCards = [
    {
      label: 'Liquid Capital',
      sublabel: `Available: ${formatCurrency(availableBalance, currency, numberFormat)}`,
      value: formatCurrency(totalBalance, currency, numberFormat),
      icon: Wallet,
      tag: 'Liquid Assets',
      tagColor: 'text-[#6B7280] dark:text-[#9CA3AF] bg-[#F3F4F6] dark:bg-slate-800',
    },
    {
      label: 'Monthly Inflow',
      sublabel: '+4.2% fiscal trend',
      value: formatCurrency(monthlyIncome, currency, numberFormat),
      icon: ArrowUpRight,
      tag: 'Earned & Passive',
      tagColor: 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60',
      valueColor: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      label: 'Monthly Outflows',
      sublabel: `${filteredTransactions.filter(t => t.type === 'expense').length} audited debits`,
      value: formatCurrency(monthlyExpenses, currency, numberFormat),
      icon: ArrowDownRight,
      tag: 'Discretionary & Fixed',
      tagColor: 'text-orange-700 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/60',
      valueColor: 'text-orange-600 dark:text-orange-400',
    },
    {
      label: 'Retained Surplus',
      sublabel: `${savingsRate}% Capital Retention Rate`,
      value: formatCurrency(monthlySavings, currency, numberFormat),
      icon: PiggyBank,
      tag: 'Savings Surplus',
      tagColor: 'text-[#4338CA] dark:text-indigo-400 bg-[#EEF2FF] dark:bg-indigo-950/60',
    },
    {
      label: 'Invested Assets',
      sublabel: `+${investmentReturnPercent}% (+${formatCurrency(totalInvestmentReturns, currency, numberFormat)})`,
      value: formatCurrency(currentInvestmentValue, currency, numberFormat),
      icon: TrendingUp,
      tag: 'Portfolio Valuation',
      tagColor: 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60',
    },
    {
      label: 'Consolidated Net Worth',
      sublabel: 'Assets minus liabilities',
      value: formatCurrency(netWorth, currency, numberFormat),
      icon: IndianRupee,
      tag: 'Total Balance Sheet',
      tagColor: 'text-[#4338CA] dark:text-indigo-400 bg-[#EEF2FF] dark:bg-indigo-950/60',
      valueColor: 'text-[#4338CA] dark:text-indigo-400',
    },
    {
      label: 'Savings Consistency',
      sublabel: 'Target threshold sustained',
      value: '4 Quarters',
      icon: Flame,
      tag: 'Discipline Index',
      tagColor: 'text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60',
    },
    {
      label: 'Health Index',
      sublabel: financialHealthScore >= 75 ? 'Institutional grade resilience' : 'Moderate capital buffer',
      value: `${financialHealthScore} / 100`,
      icon: ShieldCheck,
      tag: 'Fiscal Stability',
      tagColor: 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60',
      onClick: () => setCurrentView('spending-analysis'),
      isClickable: true,
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* 1. Executive Summary Metric Matrix */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-20px' }}
        transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1.0] }}
        className="space-y-3"
      >
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <Activity size={16} className="text-[#4338CA] dark:text-indigo-400" />
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6B7280] dark:text-[#9CA3AF]">
              Executive Financial Metrics
            </h2>
          </div>
          <span className="text-[11px] text-[#9CA3AF]">Real-time Position</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {metricCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                onClick={card.onClick}
                className={`p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-[#1F2937] shadow-2xs transition-all hover:border-[#D1D5DB] dark:hover:border-slate-700 ${
                  card.isClickable ? 'cursor-pointer' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${card.tagColor}`}>
                    {card.tag}
                  </span>
                  <div className="w-7 h-7 rounded-md bg-[#F9FAFB] dark:bg-slate-800 text-[#111827] dark:text-white flex items-center justify-center shadow-2xs">
                    <Icon size={14} />
                  </div>
                </div>

                <div className={`mt-3 text-lg sm:text-2xl font-bold tracking-tight ${card.valueColor || 'text-[#111827] dark:text-white'}`}>
                  {card.value}
                </div>

                <div className="mt-1 text-xs text-[#6B7280] dark:text-[#9CA3AF] truncate">
                  {card.sublabel}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* 2. Strategic Advisory Highlight Banner */}
      <SectionCard
        className="bg-[#111827] text-white border-[#1F2937]"
        bodyClassName="p-5 sm:p-6"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-[#4338CA] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
              <Sparkles size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-semibold text-white tracking-wide uppercase">
                  Executive Intelligence & Advisory
                </span>
                <span className="text-[9px] px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-300 font-bold uppercase tracking-wider border border-emerald-800/60">
                  {savingsRate}% Retained Capital
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#9CA3AF] mt-1.5 leading-relaxed max-w-2xl">
                Current liquid surplus retention is operating at <strong className="text-white font-semibold">{savingsRate}%</strong> of aggregate monthly revenues. Discretionary outflow concentration remains weighted toward culinary & lifestyle entries (₹{formatIndianNumber(categorySpentMap['Food'] || 0)}).
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0 w-full sm:w-auto">
            <button
              onClick={() => setIsAssistantOpen(true)}
              className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-white text-[#111827] hover:bg-slate-100 text-xs font-semibold transition-colors shadow-2xs flex items-center justify-center gap-1.5"
            >
              <Sparkles size={13} className="text-[#4338CA]" />
              <span>Consult Wealth AI</span>
            </button>
            <button
              onClick={() => setCurrentView('spending-analysis')}
              className="flex-1 sm:flex-none px-4 py-2 rounded-xl border border-[#374151] text-[#D1D5DB] hover:text-white hover:bg-slate-800 text-xs font-medium transition-colors text-center"
            >
              Audit Breakdown
            </button>
          </div>
        </div>
      </SectionCard>

      {/* 3. Analytics Matrix: Cash Flow Reconciliation & Category Outflows */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        {/* Cash Flow Reconciliation Chart */}
        <SectionCard
          title="Cash Flow & Inflow-to-Outflow Trajectory"
          subtitle="Monthly revenue versus operating expenditures"
          icon={BarChart3}
          className="lg:col-span-2"
          actions={
            <div className="flex items-center gap-3 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#111827] dark:bg-white" />
                <span className="text-[#6B7280] dark:text-[#9CA3AF] text-[11px]">Inflow</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-orange-500" />
                <span className="text-[#6B7280] dark:text-[#9CA3AF] text-[11px]">Outflow</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-[#6B7280] dark:text-[#9CA3AF] text-[11px]">Surplus</span>
              </div>
            </div>
          }
        >
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cashFlowData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fontSize: 11, fill: '#9CA3AF' }}
                  tickFormatter={val => `₹${val / 1000}k`}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(val: any) => formatCurrency(Number(val), currency, numberFormat)}
                  contentStyle={{
                    backgroundColor: '#111827',
                    borderColor: '#374151',
                    borderRadius: '10px',
                    fontSize: '12px',
                    color: '#FFF',
                  }}
                />
                <Bar dataKey="income" fill="#111827" radius={[4, 4, 0, 0]} name="Inflow" />
                <Bar dataKey="expenses" fill="#F97316" radius={[4, 4, 0, 0]} name="Outflow" />
                <Bar dataKey="savings" fill="#10B981" radius={[4, 4, 0, 0]} name="Surplus" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        {/* Capital Allocation & Expenditure Donut */}
        <SectionCard
          title="Discretionary Expenditure"
          subtitle="Distribution by category"
          icon={PieIcon}
          actions={
            <button
              onClick={() => setCurrentView('monthly-expense')}
              className="text-xs text-[#4338CA] dark:text-indigo-400 hover:underline flex items-center gap-1 font-semibold"
            >
              Details <ChevronRight size={12} />
            </button>
          }
        >
          <div className="h-44 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {categoryChartData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val: any) => formatCurrency(Number(val), currency, numberFormat)}
                  contentStyle={{
                    backgroundColor: '#111827',
                    borderColor: '#374151',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#FFF',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[10px] text-[#9CA3AF] font-medium uppercase tracking-wider">Total</span>
              <span className="text-xs font-bold text-[#111827] dark:text-white">
                {formatCurrency(monthlyExpenses, currency, numberFormat)}
              </span>
            </div>
          </div>

          <div className="mt-3 space-y-1.5 max-h-32 overflow-y-auto scrollbar-thin">
            {categoryChartData.slice(0, 4).map((item, idx) => (
              <div key={item.name} className="flex items-center justify-between text-xs py-0.5">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                  />
                  <span className="text-[#6B7280] dark:text-slate-300 truncate">{item.name}</span>
                </div>
                <span className="font-semibold text-[#111827] dark:text-white">
                  {formatCurrency(item.value, currency, numberFormat)}
                </span>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      {/* 4. Ledger & Execution Shortcuts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        {/* Capital Ledger & Transaction Audit */}
        <SectionCard
          title="Capital Ledger & Transaction Audit"
          subtitle="Verified real-time debits, credits, and inter-bank settlements"
          icon={Receipt}
          className="lg:col-span-2"
          actions={
            <button
              onClick={() => setCurrentView('expenses')}
              className="text-xs text-[#4338CA] dark:text-indigo-400 hover:underline flex items-center gap-1 font-semibold"
            >
              Full Ledger ({filteredTransactions.length}) <ChevronRight size={12} />
            </button>
          }
        >
          <div className="divide-y divide-[#E5E7EB] dark:divide-[#374151]">
            {recentTransactions.map(tx => (
              <div key={tx.id} className="py-3 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      tx.type === 'income'
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400'
                        : 'bg-[#F3F4F6] dark:bg-slate-800 text-[#111827] dark:text-slate-300'
                    }`}
                  >
                    {tx.type === 'income' ? <ArrowUpRight size={15} /> : <CreditCard size={15} />}
                  </div>
                  <div className="min-w-0">
                    <div className="font-medium text-[#111827] dark:text-white truncate">
                      {tx.title}
                    </div>
                    <div className="text-[11px] text-[#6B7280] dark:text-[#9CA3AF] flex items-center gap-2 mt-0.5">
                      <span>{formatDate(tx.date)}</span>
                      <span>•</span>
                      <span className="px-1.5 py-0.2 rounded bg-[#F3F4F6] dark:bg-slate-800 text-[#6B7280] dark:text-slate-300">
                        {tx.category}
                      </span>
                      <span>•</span>
                      <span>{tx.paymentMethod}</span>
                    </div>
                  </div>
                </div>

                <div
                  className={`font-semibold shrink-0 text-right ${
                    tx.type === 'income'
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-[#111827] dark:text-white'
                  }`}
                >
                  {tx.type === 'income' ? '+' : '-'}
                  {formatCurrency(tx.amount, currency, numberFormat)}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => setIsAddTransactionOpen(true)}
            className="w-full mt-3 py-2.5 border border-dashed border-[#E5E7EB] dark:border-[#374151] rounded-xl text-xs font-semibold text-[#6B7280] dark:text-[#9CA3AF] hover:bg-[#F9FAFB] dark:hover:bg-slate-800 hover:text-[#111827] dark:hover:text-white transition-colors flex items-center justify-center gap-1.5"
          >
            <Plus size={14} /> Record New Transaction Entry
          </button>
        </SectionCard>

        {/* Operational Shortcuts & Category Budgets */}
        <div className="space-y-6">
          {/* Execution Shortcuts */}
          <SectionCard
            title="Execution Shortcuts"
            subtitle="Immediate operational commands"
            icon={Layers}
          >
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => setIsAddTransactionOpen(true)}
                className="p-3 rounded-xl border border-[#E5E7EB] dark:border-[#374151] hover:bg-[#F9FAFB] dark:hover:bg-slate-800 text-left text-xs font-medium text-[#111827] dark:text-slate-200 transition-colors flex flex-col gap-1.5 shadow-2xs"
              >
                <CreditCard size={15} className="text-emerald-600" />
                <span className="font-semibold">Log Outflow</span>
              </button>
              <button
                onClick={() => setIsAddInvestmentOpen(true)}
                className="p-3 rounded-xl border border-[#E5E7EB] dark:border-[#374151] hover:bg-[#F9FAFB] dark:hover:bg-slate-800 text-left text-xs font-medium text-[#111827] dark:text-slate-200 transition-colors flex flex-col gap-1.5 shadow-2xs"
              >
                <TrendingUp size={15} className="text-[#4338CA]" />
                <span className="font-semibold">Add Holding</span>
              </button>
              <button
                onClick={() => setIsAddGoalOpen(true)}
                className="p-3 rounded-xl border border-[#E5E7EB] dark:border-[#374151] hover:bg-[#F9FAFB] dark:hover:bg-slate-800 text-left text-xs font-medium text-[#111827] dark:text-slate-200 transition-colors flex flex-col gap-1.5 shadow-2xs"
              >
                <Target size={15} className="text-blue-600" />
                <span className="font-semibold">Capital Target</span>
              </button>
              <button
                onClick={() => setCurrentView('nifty-opportunities')}
                className="p-3 rounded-xl border border-[#E5E7EB] dark:border-[#374151] hover:bg-[#F9FAFB] dark:hover:bg-slate-800 text-left text-xs font-medium text-[#111827] dark:text-slate-200 transition-colors flex flex-col gap-1.5 shadow-2xs"
              >
                <Sparkles size={15} className="text-amber-600" />
                <span className="font-semibold">NIFTY Alpha</span>
              </button>
            </div>
          </SectionCard>

          {/* Fiscal Budget Variance */}
          <SectionCard
            title="Fiscal Budget Variance"
            subtitle="Departmental allocations vs spend"
            icon={Target}
            actions={
              <button
                onClick={() => setCurrentView('budgets')}
                className="text-xs text-[#4338CA] dark:text-indigo-400 hover:underline font-semibold"
              >
                Planner
              </button>
            }
          >
            <div className="space-y-3.5">
              {categoryBudgets.slice(0, 3).map(b => {
                const spent = categorySpentMap[b.category] || 0;
                const percent = Math.min(100, Math.round((spent / (b.allocated || 1)) * 100));
                const isOver = spent > b.allocated;

                return (
                  <div key={b.category} className="text-xs">
                    <div className="flex items-center justify-between text-[#6B7280] dark:text-slate-300 mb-1">
                      <span className="font-medium text-[#111827] dark:text-white">{b.category}</span>
                      <span className={isOver ? 'text-rose-600 font-bold' : 'text-[#6B7280] dark:text-[#9CA3AF]'}>
                        {formatCurrency(spent, currency, numberFormat)} / {formatCurrency(b.allocated, currency, numberFormat)}
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-[#F3F4F6] dark:bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isOver
                            ? 'bg-rose-500'
                            : percent > 85
                            ? 'bg-amber-500'
                            : 'bg-[#111827] dark:bg-emerald-400'
                        }`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
};
