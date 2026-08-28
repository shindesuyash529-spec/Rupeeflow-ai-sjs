import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  TrendingUp,
  PieChart as PieChartIcon,
  Plus,
  ArrowUpRight,
  ShieldCheck,
  Calendar,
  Layers,
  Trash2,
  ExternalLink,
  Sparkles,
  DollarSign,
  Activity,
  SlidersHorizontal,
  Briefcase,
  Award,
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
} from 'recharts';
import { useFinance } from '../context/FinanceContext';
import { Investment, InvestmentType } from '../types';
import { formatCurrency, formatIndianNumber, calculateSIP } from '../utils/formatters';
import { SectionCard } from './common/SectionCard';

export const InvestmentsView: React.FC = () => {
  const {
    investments,
    deleteInvestment,
    totalInvested,
    currentInvestmentValue,
    totalInvestmentReturns,
    investmentReturnPercent,
    currency,
    numberFormat,
    setIsAddInvestmentOpen,
    setCurrentView,
  } = useFinance();

  const [selectedType, setSelectedType] = useState<string>('All');

  // SIP Growth projection interactive state
  const [sipMonthly, setSipMonthly] = useState<number>(15000);
  const [sipReturnRate, setSipReturnRate] = useState<number>(12);
  const [sipYears, setSipYears] = useState<number>(10);

  // Asset allocation aggregation
  const allocationMap = useMemo(() => {
    const map: Record<string, number> = {};
    investments.forEach(inv => {
      map[inv.type] = (map[inv.type] || 0) + inv.currentValue;
    });
    return Object.entries(map).map(([name, value]) => ({
      name,
      value,
      percentage: currentInvestmentValue > 0 ? Math.round((value / currentInvestmentValue) * 100) : 0,
    }));
  }, [investments, currentInvestmentValue]);

  const COLORS = ['#111827', '#4338CA', '#059669', '#D97706', '#7C3AED', '#2563EB', '#64748B'];

  // Filtered investments list
  const filteredList = useMemo(() => {
    if (selectedType === 'All') return investments;
    return investments.filter(i => i.type === selectedType);
  }, [investments, selectedType]);

  // SIP calculation results
  const sipResult = useMemo(() => {
    return calculateSIP(sipMonthly, sipReturnRate, sipYears);
  }, [sipMonthly, sipReturnRate, sipYears]);

  // Growth trajectory chart
  const sipGrowthTimeline = useMemo(() => {
    const timeline = [];
    for (let yr = 1; yr <= sipYears; yr++) {
      const res = calculateSIP(sipMonthly, sipReturnRate, yr);
      timeline.push({
        year: `Yr ${yr}`,
        invested: res.investedAmount,
        wealth: res.futureValue,
        returns: res.estimatedReturns,
      });
    }
    return timeline;
  }, [sipMonthly, sipReturnRate, sipYears]);

  const investmentTypes = ['All', 'Stock', 'Mutual Fund', 'Gold', 'Fixed Deposit', 'PPF', 'NPS', 'Crypto'];

  const metricCards = [
    {
      title: 'Aggregate Principal Invested',
      value: formatCurrency(totalInvested, currency, numberFormat),
      subtext: `Across ${investments.length} audited positions`,
      icon: Briefcase,
      badge: 'Cost Basis',
    },
    {
      title: 'Mark-to-Market Valuation',
      value: formatCurrency(currentInvestmentValue, currency, numberFormat),
      subtext: `+${investmentReturnPercent}% aggregate capital gain`,
      icon: TrendingUp,
      badge: 'Portfolio Value',
      valueColor: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      title: 'Cumulative Unrealized Gains',
      value: `+${formatCurrency(totalInvestmentReturns, currency, numberFormat)}`,
      subtext: 'Net capital appreciation',
      icon: Award,
      badge: 'Alpha Surplus',
      valueColor: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      title: 'Estimated Intraday Movement',
      value: '+₹4,280',
      subtext: '+0.94% today (NIFTY 50 benchmark +0.80%)',
      icon: ArrowUpRight,
      badge: 'Daily Session',
      valueColor: 'text-emerald-600 dark:text-emerald-400',
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* 1. Portfolio Metric Grid */}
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
              Portfolio Valuation & Performance
            </h2>
          </div>
          <span className="text-[11px] text-[#9CA3AF]">Mark-to-Market</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {metricCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-[#1F2937] shadow-2xs"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F3F4F6] dark:bg-slate-800 text-[#6B7280] dark:text-[#9CA3AF]">
                    {card.badge}
                  </span>
                  <div className="w-7 h-7 rounded-md bg-[#F9FAFB] dark:bg-slate-800 text-[#111827] dark:text-white flex items-center justify-center shadow-2xs">
                    <Icon size={14} />
                  </div>
                </div>

                <div className={`mt-3 text-xl sm:text-2xl font-bold tracking-tight ${card.valueColor || 'text-[#111827] dark:text-white'}`}>
                  {card.value}
                </div>

                <div className="mt-1 text-xs text-[#6B7280] dark:text-[#9CA3AF] truncate">
                  {card.subtext}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* 2. Asset Allocation & Market Opportunities Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        {/* Asset Class Diversification Donut */}
        <SectionCard
          title="Asset Allocation & Diversification Matrix"
          subtitle="Proportional capital exposure across financial vehicles"
          icon={PieChartIcon}
          className="lg:col-span-5"
          actions={
            <button
              onClick={() => setCurrentView('risk-profile')}
              className="text-xs text-[#4338CA] dark:text-indigo-400 hover:underline font-semibold"
            >
              Risk Profile
            </button>
          }
        >
          <div className="h-56 relative my-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={allocationMap}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {allocationMap.map((_, idx) => (
                    <Cell key={`inv-cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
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
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[10px] text-[#9CA3AF] uppercase font-semibold tracking-wider">AUM</span>
              <span className="text-sm font-bold text-[#111827] dark:text-white">
                {formatCurrency(currentInvestmentValue, currency, numberFormat)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs pt-2">
            {allocationMap.map((a, idx) => (
              <div key={a.name} className="flex items-center gap-2 py-0.5">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                <span className="text-[#6B7280] dark:text-slate-300 truncate">
                  {a.name} ({a.percentage}%)
                </span>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* NIFTY 50 Bluechip Equity Intelligence */}
        <SectionCard
          title="Institutional Equity Research & NIFTY Intelligence"
          subtitle="Grounded corporate governance, ROE, and valuation metrics"
          icon={Sparkles}
          className="lg:col-span-7"
          actions={
            <button
              onClick={() => setCurrentView('nifty-opportunities')}
              className="text-xs text-[#4338CA] dark:text-indigo-400 hover:underline flex items-center gap-1 font-semibold"
            >
              Comprehensive Research <ExternalLink size={12} />
            </button>
          }
        >
          <p className="text-xs text-[#6B7280] dark:text-slate-300 leading-relaxed mb-4">
            Curated Indian market leaders demonstrating consistent return on equity (ROE &gt; 18%), robust balance sheet liquidity, and attractive price-to-earnings multiples for compounding capital.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
            <div className="p-3.5 rounded-xl bg-[#F9FAFB] dark:bg-slate-800/80 border border-[#E5E7EB] dark:border-[#374151]">
              <div className="font-bold text-[#111827] dark:text-white text-xs">Reliance Ind.</div>
              <div className="text-[11px] text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">₹2,980 • Low P/E Valuation</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F9FAFB] dark:bg-slate-800/80 border border-[#E5E7EB] dark:border-[#374151]">
              <div className="font-bold text-[#111827] dark:text-white text-xs">HDFC Bank</div>
              <div className="text-[11px] text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">₹1,640 • Banking Sector Anchor</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F9FAFB] dark:bg-slate-800/80 border border-[#E5E7EB] dark:border-[#374151]">
              <div className="font-bold text-[#111827] dark:text-white text-xs">TCS Ltd.</div>
              <div className="text-[11px] text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">₹4,150 • 48% Industry ROE</div>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <button
              onClick={() => setIsAddInvestmentOpen(true)}
              className="px-4 py-2 rounded-xl bg-[#111827] dark:bg-white text-white dark:text-[#111827] text-xs font-semibold shadow-2xs hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              <Plus size={14} /> Add Position Entry
            </button>
            <button
              onClick={() => setCurrentView('risk-profile')}
              className="px-4 py-2 rounded-xl border border-[#E5E7EB] dark:border-[#374151] text-[#111827] dark:text-slate-200 text-xs font-medium hover:bg-[#F9FAFB] dark:hover:bg-slate-800 transition-colors"
            >
              Audit Suitability Matrix
            </button>
          </div>
        </SectionCard>
      </div>

      {/* 3. Holdings Ledger Table */}
      <SectionCard
        title="Active Security Holdings & Position Ledger"
        subtitle="Individual securities, mutual funds, sovereign debt, and commodities"
        icon={Layers}
        bodyClassName="p-0"
        actions={
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none">
            {investmentTypes.map(t => (
              <button
                key={t}
                onClick={() => setSelectedType(t)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedType === t
                    ? 'bg-[#111827] text-white dark:bg-white dark:text-[#111827]'
                    : 'bg-[#F3F4F6] dark:bg-slate-800 text-[#6B7280] dark:text-slate-300 hover:bg-[#E5E7EB] dark:hover:bg-slate-700'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F9FAFB] dark:bg-slate-800/80 text-[#6B7280] dark:text-[#9CA3AF] uppercase tracking-wider font-semibold border-b border-[#E5E7EB] dark:border-[#374151]">
              <tr>
                <th className="py-3.5 px-4 font-semibold">Security / Holding</th>
                <th className="py-3.5 px-4 font-semibold">Asset Class</th>
                <th className="py-3.5 px-4 font-semibold">Units / Allocation</th>
                <th className="py-3.5 px-4 font-semibold text-right">Cost Basis</th>
                <th className="py-3.5 px-4 font-semibold text-right">Current Value</th>
                <th className="py-3.5 px-4 font-semibold text-right">Unrealized P&L</th>
                <th className="py-3.5 px-4 font-semibold text-center">Governance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#374151]">
              {filteredList.map(inv => {
                const profit = inv.currentValue - inv.amountInvested;
                const percent = Number(((profit / (inv.amountInvested || 1)) * 100).toFixed(1));
                const isPositive = profit >= 0;

                return (
                  <tr key={inv.id} className="hover:bg-[#F9FAFB] dark:hover:bg-slate-800/50 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-[#111827] dark:text-white">
                      {inv.name}
                      {inv.notes && (
                        <div className="text-[11px] text-[#6B7280] dark:text-[#9CA3AF] font-normal">{inv.notes}</div>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded-md bg-[#F3F4F6] dark:bg-slate-800 text-[#111827] dark:text-slate-300 text-[11px] font-medium">
                        {inv.type}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-[#6B7280] dark:text-slate-300">
                      {inv.units ? `${inv.units} units` : 'Direct Holding'}
                    </td>
                    <td className="py-3.5 px-4 text-right font-medium text-[#6B7280] dark:text-slate-300">
                      {formatCurrency(inv.amountInvested, currency, numberFormat)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-bold text-[#111827] dark:text-white">
                      {formatCurrency(inv.currentValue, currency, numberFormat)}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className={`font-semibold ${isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600'}`}>
                        {isPositive ? '+' : ''}
                        {formatCurrency(profit, currency, numberFormat)}
                      </div>
                      <div className={`text-[10px] ${isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600'}`}>
                        ({isPositive ? '+' : ''}
                        {percent}%)
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <button
                        onClick={() => deleteInvestment(inv.id)}
                        className="p-1.5 rounded-lg text-[#9CA3AF] hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                        title="Liquidate / Remove holding record"
                      >
                        <Trash2 size={13} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* 4. Systematic Investment Plan (SIP) Compounding Trajectory */}
      <SectionCard
        title="Systematic Investment Plan (SIP) Compounding Trajectory"
        subtitle="Mathematical capital accumulation simulations across multi-year horizons"
        icon={SlidersHorizontal}
        badge={
          <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
            Compounding Engine
          </span>
        }
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-1">
          {/* Controls */}
          <div className="lg:col-span-5 space-y-4 text-xs">
            {/* Monthly SIP Amount */}
            <div className="p-3.5 rounded-xl bg-[#F9FAFB] dark:bg-slate-800/60 border border-[#E5E7EB] dark:border-[#374151]">
              <div className="flex items-center justify-between font-medium text-[#6B7280] dark:text-slate-300 mb-1.5">
                <span>Monthly Allocation</span>
                <span className="text-[#111827] dark:text-white font-bold text-sm">
                  {formatCurrency(sipMonthly, currency, numberFormat)}
                </span>
              </div>
              <input
                type="range"
                min="1000"
                max="100000"
                step="1000"
                value={sipMonthly}
                onChange={e => setSipMonthly(Number(e.target.value))}
                className="w-full h-1.5 rounded-lg bg-[#E5E7EB] dark:bg-slate-700 accent-[#111827] dark:accent-white cursor-pointer"
              />
            </div>

            {/* Expected Annual CAGR */}
            <div className="p-3.5 rounded-xl bg-[#F9FAFB] dark:bg-slate-800/60 border border-[#E5E7EB] dark:border-[#374151]">
              <div className="flex items-center justify-between font-medium text-[#6B7280] dark:text-slate-300 mb-1.5">
                <span>Expected CAGR Rate</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold text-sm">{sipReturnRate}% p.a.</span>
              </div>
              <input
                type="range"
                min="6"
                max="20"
                step="0.5"
                value={sipReturnRate}
                onChange={e => setSipReturnRate(Number(e.target.value))}
                className="w-full h-1.5 rounded-lg bg-[#E5E7EB] dark:bg-slate-700 accent-[#111827] dark:accent-white cursor-pointer"
              />
            </div>

            {/* Horizon */}
            <div className="p-3.5 rounded-xl bg-[#F9FAFB] dark:bg-slate-800/60 border border-[#E5E7EB] dark:border-[#374151]">
              <div className="flex items-center justify-between font-medium text-[#6B7280] dark:text-slate-300 mb-1.5">
                <span>Investment Horizon</span>
                <span className="text-[#111827] dark:text-white font-bold text-sm">{sipYears} Years</span>
              </div>
              <input
                type="range"
                min="1"
                max="30"
                step="1"
                value={sipYears}
                onChange={e => setSipYears(Number(e.target.value))}
                className="w-full h-1.5 rounded-lg bg-[#E5E7EB] dark:bg-slate-700 accent-[#111827] dark:accent-white cursor-pointer"
              />
            </div>

            {/* Outcomes */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="p-3.5 rounded-xl bg-[#F9FAFB] dark:bg-slate-800/80 border border-[#E5E7EB] dark:border-[#374151]">
                <div className="text-[11px] text-[#6B7280] dark:text-[#9CA3AF]">Committed Principal</div>
                <div className="text-sm font-bold text-[#111827] dark:text-white mt-1">
                  {formatCurrency(sipResult.investedAmount, currency, numberFormat)}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60">
                <div className="text-[11px] text-emerald-700 dark:text-emerald-400">Compounded Wealth</div>
                <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                  {formatCurrency(sipResult.futureValue, currency, numberFormat)}
                </div>
              </div>
            </div>
          </div>

          {/* Timeline Chart */}
          <div className="lg:col-span-7 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sipGrowthTimeline} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <XAxis dataKey="year" tick={{ fontSize: 10, fill: '#9CA3AF' }} />
                <YAxis
                  tick={{ fontSize: 10, fill: '#9CA3AF' }}
                  tickFormatter={val => `₹${val >= 100000 ? `${(val / 100000).toFixed(1)}L` : `${val / 1000}k`}`}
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
                <Line type="monotone" dataKey="wealth" stroke="#10B981" strokeWidth={2.5} name="Total Accumulated Wealth" />
                <Line type="monotone" dataKey="invested" stroke="#6B7280" strokeWidth={1.5} strokeDasharray="3 3" name="Invested Principal" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </SectionCard>
    </div>
  );
};
