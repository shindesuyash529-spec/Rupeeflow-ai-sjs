import React, { useState, useMemo } from 'react';
import {
  Calculator,
  TrendingUp,
  CreditCard,
  Flame,
  Clock,
  Sparkles,
  PieChart as PieChartIcon,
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
import { calculateSIP, calculateEMI, formatCurrency, formatIndianNumber } from '../utils/formatters';

export const CalculatorsView: React.FC = () => {
  const { currency, numberFormat } = useFinance();
  const [activeTab, setActiveTab] = useState<'sip' | 'emi' | 'compound' | 'fire' | 'inflation'>('sip');

  // SIP Calculator State
  const [sipMonthly, setSipMonthly] = useState<number>(10000);
  const [sipRate, setSipRate] = useState<number>(12);
  const [sipYears, setSipYears] = useState<number>(15);

  const sipResult = useMemo(() => calculateSIP(sipMonthly, sipRate, sipYears), [sipMonthly, sipRate, sipYears]);

  // EMI Calculator State
  const [loanAmount, setLoanAmount] = useState<number>(3000000);
  const [loanRate, setLoanRate] = useState<number>(8.5);
  const [loanTenureYears, setLoanTenureYears] = useState<number>(20);

  const emiResult = useMemo(
    () => calculateEMI(loanAmount, loanRate, loanTenureYears),
    [loanAmount, loanRate, loanTenureYears]
  );

  // Compound Interest State
  const [ciPrincipal, setCiPrincipal] = useState<number>(100000);
  const [ciAnnualAddition, setCiAnnualAddition] = useState<number>(50000);
  const [ciRate, setCiRate] = useState<number>(10);
  const [ciYears, setCiYears] = useState<number>(10);

  const ciResult = useMemo(() => {
    let balance = ciPrincipal;
    let totalDeposited = ciPrincipal;
    for (let yr = 1; yr <= ciYears; yr++) {
      balance = (balance + ciAnnualAddition) * (1 + ciRate / 100);
      totalDeposited += ciAnnualAddition;
    }
    const interest = Math.round(balance - totalDeposited);
    return { futureValue: Math.round(balance), totalDeposited, totalInterest: interest };
  }, [ciPrincipal, ciAnnualAddition, ciRate, ciYears]);

  // FIRE Calculator State
  const [fireMonthlyExp, setFireMonthlyExp] = useState<number>(50000);
  const [fireInflation, setFireInflation] = useState<number>(6);
  const [fireYearsToRetire, setFireYearsToRetire] = useState<number>(15);
  const [fireYearsInRetire, setFireYearsInRetire] = useState<number>(30);

  const fireResult = useMemo(() => {
    // Future annual expense at retirement
    const annualCurrentExp = fireMonthlyExp * 12;
    const futureAnnualExp = annualCurrentExp * Math.pow(1 + fireInflation / 100, fireYearsToRetire);
    // 25x Rule (4% Safe Withdrawal Rate) based on future annual expense
    const corpusNeeded = futureAnnualExp * 25;
    return {
      futureAnnualExp: Math.round(futureAnnualExp),
      corpusNeeded: Math.round(corpusNeeded),
    };
  }, [fireMonthlyExp, fireInflation, fireYearsToRetire, fireYearsInRetire]);

  // Inflation Calculator State
  const [infCurrentCost, setInfCurrentCost] = useState<number>(500000);
  const [infRate, setInfRate] = useState<number>(6);
  const [infYears, setInfYears] = useState<number>(10);

  const infFutureCost = useMemo(() => {
    return Math.round(infCurrentCost * Math.pow(1 + infRate / 100, infYears));
  }, [infCurrentCost, infRate, infYears]);

  const tabs = [
    { id: 'sip', label: 'SIP Calculator', icon: TrendingUp },
    { id: 'emi', label: 'Loan / EMI', icon: CreditCard },
    { id: 'compound', label: 'Compound Interest', icon: Calculator },
    { id: 'fire', label: 'FIRE / Retirement', icon: Flame },
    { id: 'inflation', label: 'Inflation Impact', icon: Clock },
  ];

  return (
    <div className="space-y-6">
      {/* 1. Header Banner */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
          <Sparkles size={15} />
          Financial Math Suite
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
          Financial Planning Calculators
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-2xl leading-relaxed">
          Interactive math calculators designed for Indian tax, compounding, loan amortizations, and retirement milestones.
        </p>

        {/* Tab Buttons */}
        <div className="flex items-center gap-2 mt-5 overflow-x-auto pb-1 scrollbar-none">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-slate-900 text-white dark:bg-emerald-600 dark:text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                }`}
              >
                <Icon size={14} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Calculator Body */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        {/* SIP Calculator Tab */}
        {activeTab === 'sip' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 space-y-5 text-xs">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">SIP Calculator</h3>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Monthly Investment</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {formatCurrency(sipMonthly, currency, numberFormat)}
                  </span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="100000"
                  step="500"
                  value={sipMonthly}
                  onChange={e => setSipMonthly(Number(e.target.value))}
                  className="w-full h-2 rounded-lg bg-slate-200 dark:bg-slate-700 accent-emerald-600"
                />
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Expected Return Rate (p.a.)</span>
                  <span className="font-bold text-emerald-600">{sipRate}%</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="25"
                  step="0.5"
                  value={sipRate}
                  onChange={e => setSipRate(Number(e.target.value))}
                  className="w-full h-2 rounded-lg bg-slate-200 dark:bg-slate-700 accent-emerald-600"
                />
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Time Period (Years)</span>
                  <span className="font-bold text-slate-900 dark:text-white">{sipYears} Years</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="35"
                  step="1"
                  value={sipYears}
                  onChange={e => setSipYears(Number(e.target.value))}
                  className="w-full h-2 rounded-lg bg-slate-200 dark:bg-slate-700 accent-emerald-600"
                />
              </div>
            </div>

            <div className="lg:col-span-6 p-6 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 flex flex-col justify-between">
              <div>
                <div className="text-xs text-slate-400">Total Projected Wealth</div>
                <div className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
                  {formatCurrency(sipResult.futureValue, currency, numberFormat)}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 my-4 pt-4 border-t border-slate-200 dark:border-slate-700 text-xs">
                <div>
                  <div className="text-slate-400">Invested Amount</div>
                  <div className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                    {formatCurrency(sipResult.investedAmount, currency, numberFormat)}
                  </div>
                </div>
                <div>
                  <div className="text-slate-400">Estimated Returns</div>
                  <div className="text-base font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                    +{formatCurrency(sipResult.estimatedReturns, currency, numberFormat)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Loan / EMI Calculator Tab */}
        {activeTab === 'emi' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 space-y-5 text-xs">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Home / Car Loan EMI</h3>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Loan Amount</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {formatCurrency(loanAmount, currency, numberFormat)}
                  </span>
                </div>
                <input
                  type="range"
                  min="50000"
                  max="20000000"
                  step="50000"
                  value={loanAmount}
                  onChange={e => setLoanAmount(Number(e.target.value))}
                  className="w-full h-2 rounded-lg bg-slate-200 dark:bg-slate-700 accent-emerald-600"
                />
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Interest Rate (p.a.)</span>
                  <span className="font-bold text-slate-900 dark:text-white">{loanRate}%</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="18"
                  step="0.1"
                  value={loanRate}
                  onChange={e => setLoanRate(Number(e.target.value))}
                  className="w-full h-2 rounded-lg bg-slate-200 dark:bg-slate-700 accent-emerald-600"
                />
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Loan Tenure (Years)</span>
                  <span className="font-bold text-slate-900 dark:text-white">{loanTenureYears} Years</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="30"
                  step="1"
                  value={loanTenureYears}
                  onChange={e => setLoanTenureYears(Number(e.target.value))}
                  className="w-full h-2 rounded-lg bg-slate-200 dark:bg-slate-700 accent-emerald-600"
                />
              </div>
            </div>

            <div className="lg:col-span-6 p-6 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 flex flex-col justify-between">
              <div>
                <div className="text-xs text-slate-400">Monthly EMI</div>
                <div className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                  {formatCurrency(emiResult.monthlyEMI, currency, numberFormat)}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 my-4 pt-4 border-t border-slate-200 dark:border-slate-700 text-xs">
                <div>
                  <div className="text-slate-400">Total Interest Payable</div>
                  <div className="text-base font-bold text-rose-500 mt-0.5">
                    {formatCurrency(emiResult.totalInterest, currency, numberFormat)}
                  </div>
                </div>
                <div>
                  <div className="text-slate-400">Total Payment (P + I)</div>
                  <div className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                    {formatCurrency(emiResult.totalPayment, currency, numberFormat)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* FIRE / Retirement Corpus Tab */}
        {activeTab === 'fire' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 space-y-5 text-xs">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                FIRE / Retirement Corpus Target
              </h3>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Current Monthly Living Expense</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {formatCurrency(fireMonthlyExp, currency, numberFormat)}
                  </span>
                </div>
                <input
                  type="range"
                  min="20000"
                  max="300000"
                  step="5000"
                  value={fireMonthlyExp}
                  onChange={e => setFireMonthlyExp(Number(e.target.value))}
                  className="w-full h-2 rounded-lg bg-slate-200 dark:bg-slate-700 accent-emerald-600"
                />
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Expected Inflation Rate</span>
                  <span className="font-bold text-slate-900 dark:text-white">{fireInflation}%</span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="10"
                  step="0.5"
                  value={fireInflation}
                  onChange={e => setFireInflation(Number(e.target.value))}
                  className="w-full h-2 rounded-lg bg-slate-200 dark:bg-slate-700 accent-emerald-600"
                />
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Years until Retirement</span>
                  <span className="font-bold text-slate-900 dark:text-white">{fireYearsToRetire} Years</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="35"
                  step="1"
                  value={fireYearsToRetire}
                  onChange={e => setFireYearsToRetire(Number(e.target.value))}
                  className="w-full h-2 rounded-lg bg-slate-200 dark:bg-slate-700 accent-emerald-600"
                />
              </div>
            </div>

            <div className="lg:col-span-6 p-6 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 flex flex-col justify-between">
              <div>
                <div className="text-xs text-slate-400">Target FIRE Retirement Corpus (25x)</div>
                <div className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
                  {formatCurrency(fireResult.corpusNeeded, currency, numberFormat)}
                </div>
              </div>

              <div className="my-4 pt-4 border-t border-slate-200 dark:border-slate-700 text-xs">
                <div className="text-slate-400">Future Inflation-Adjusted Annual Outflow</div>
                <div className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                  {formatCurrency(fireResult.futureAnnualExp, currency, numberFormat)} / year
                </div>
                <p className="text-[11px] text-slate-500 mt-2 leading-relaxed">
                  Based on the 4% Safe Withdrawal Rule, this nest egg generates permanent inflation-hedged passive cash flow without depleting your core capital.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Inflation Impact Tab */}
        {activeTab === 'inflation' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 space-y-5 text-xs">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Inflation Cost Projector
              </h3>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Current Cost of Item / College / Car</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {formatCurrency(infCurrentCost, currency, numberFormat)}
                  </span>
                </div>
                <input
                  type="range"
                  min="50000"
                  max="10000000"
                  step="50000"
                  value={infCurrentCost}
                  onChange={e => setInfCurrentCost(Number(e.target.value))}
                  className="w-full h-2 rounded-lg bg-slate-200 dark:bg-slate-700 accent-emerald-600"
                />
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Annual Inflation Rate</span>
                  <span className="font-bold text-slate-900 dark:text-white">{infRate}%</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="12"
                  step="0.5"
                  value={infRate}
                  onChange={e => setInfRate(Number(e.target.value))}
                  className="w-full h-2 rounded-lg bg-slate-200 dark:bg-slate-700 accent-emerald-600"
                />
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Years in Future</span>
                  <span className="font-bold text-slate-900 dark:text-white">{infYears} Years</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="30"
                  step="1"
                  value={infYears}
                  onChange={e => setInfYears(Number(e.target.value))}
                  className="w-full h-2 rounded-lg bg-slate-200 dark:bg-slate-700 accent-emerald-600"
                />
              </div>
            </div>

            <div className="lg:col-span-6 p-6 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 flex flex-col justify-between">
              <div>
                <div className="text-xs text-slate-400">Future Cost in {infYears} Years</div>
                <div className="text-3xl font-extrabold text-rose-500 mt-1">
                  {formatCurrency(infFutureCost, currency, numberFormat)}
                </div>
              </div>

              <div className="my-4 pt-4 border-t border-slate-200 dark:border-slate-700 text-xs">
                <div className="text-slate-400">Purchasing Power Erosion</div>
                <div className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                  +{formatCurrency(infFutureCost - infCurrentCost, currency, numberFormat)} price increase
                </div>
                <p className="text-[11px] text-slate-500 mt-2 leading-relaxed">
                  Keeping money in zero-yield savings accounts erodes purchasing power by {infRate}% annually. Equity & gold investments help stay ahead of inflation.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Compound Interest Tab */}
        {activeTab === 'compound' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 space-y-5 text-xs">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Compound Interest Calculator
              </h3>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Initial Principal</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {formatCurrency(ciPrincipal, currency, numberFormat)}
                  </span>
                </div>
                <input
                  type="range"
                  min="10000"
                  max="2000000"
                  step="10000"
                  value={ciPrincipal}
                  onChange={e => setCiPrincipal(Number(e.target.value))}
                  className="w-full h-2 rounded-lg bg-slate-200 dark:bg-slate-700 accent-emerald-600"
                />
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Annual Addition</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {formatCurrency(ciAnnualAddition, currency, numberFormat)}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="500000"
                  step="5000"
                  value={ciAnnualAddition}
                  onChange={e => setCiAnnualAddition(Number(e.target.value))}
                  className="w-full h-2 rounded-lg bg-slate-200 dark:bg-slate-700 accent-emerald-600"
                />
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Annual Interest Rate</span>
                  <span className="font-bold text-emerald-600">{ciRate}%</span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="20"
                  step="0.5"
                  value={ciRate}
                  onChange={e => setCiRate(Number(e.target.value))}
                  className="w-full h-2 rounded-lg bg-slate-200 dark:bg-slate-700 accent-emerald-600"
                />
              </div>
            </div>

            <div className="lg:col-span-6 p-6 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 flex flex-col justify-between">
              <div>
                <div className="text-xs text-slate-400">Total Future Compound Balance</div>
                <div className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
                  {formatCurrency(ciResult.futureValue, currency, numberFormat)}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 my-4 pt-4 border-t border-slate-200 dark:border-slate-700 text-xs">
                <div>
                  <div className="text-slate-400">Total Deposits</div>
                  <div className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                    {formatCurrency(ciResult.totalDeposited, currency, numberFormat)}
                  </div>
                </div>
                <div>
                  <div className="text-slate-400">Compound Interest Earned</div>
                  <div className="text-base font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                    +{formatCurrency(ciResult.totalInterest, currency, numberFormat)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
