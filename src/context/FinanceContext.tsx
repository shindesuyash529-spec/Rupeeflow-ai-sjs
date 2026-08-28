import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  Transaction,
  CategoryBudget,
  Investment,
  FinancialGoal,
  RecurringTransaction,
  CalendarEvent,
  NetWorthItem,
  NiftyStockOpportunity,
  AppNotification,
  Achievement,
  RiskProfileAnswers,
  RiskClassification,
  ViewType,
} from '../types';
import {
  INITIAL_TRANSACTIONS,
  INITIAL_CATEGORY_BUDGETS,
  INITIAL_INVESTMENTS,
  INITIAL_NIFTY_OPPORTUNITIES,
  INITIAL_GOALS,
  INITIAL_RECURRING,
  INITIAL_CALENDAR_EVENTS,
  INITIAL_NET_WORTH_ITEMS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ACHIEVEMENTS,
} from '../data/initialData';

export type DateRangeFilter =
  | 'this_month'
  | 'last_month'
  | 'last_3_months'
  | 'last_6_months'
  | 'this_year'
  | 'custom';

interface FinanceContextType {
  // Navigation & View
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
  isLandingPage: boolean;
  setIsLandingPage: (val: boolean) => void;
  
  // Theme & Preferences
  darkMode: boolean;
  setDarkMode: (val: boolean | ((prev: boolean) => boolean)) => void;
  currency: string;
  setCurrency: (c: string) => void;
  numberFormat: 'indian' | 'international';
  setNumberFormat: (f: 'indian' | 'international') => void;

  // Date Filtering
  dateRange: DateRangeFilter;
  setDateRange: (range: DateRangeFilter) => void;
  customStartDate: string;
  setCustomStartDate: (d: string) => void;
  customEndDate: string;
  setCustomEndDate: (d: string) => void;

  // Data Collections
  transactions: Transaction[];
  filteredTransactions: Transaction[];
  addTransaction: (tx: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, tx: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;

  categoryBudgets: CategoryBudget[];
  updateBudget: (category: string, allocated: number) => void;

  investments: Investment[];
  addInvestment: (inv: Omit<Investment, 'id'>) => void;
  updateInvestment: (id: string, inv: Partial<Investment>) => void;
  deleteInvestment: (id: string) => void;

  niftyOpportunities: NiftyStockOpportunity[];

  goals: FinancialGoal[];
  addGoal: (goal: Omit<FinancialGoal, 'id'>) => void;
  updateGoal: (id: string, goal: Partial<FinancialGoal>) => void;
  deleteGoal: (id: string) => void;

  recurring: RecurringTransaction[];
  addRecurring: (rec: Omit<RecurringTransaction, 'id'>) => void;
  toggleRecurring: (id: string) => void;
  deleteRecurring: (id: string) => void;

  calendarEvents: CalendarEvent[];
  toggleCalendarEventStatus: (id: string) => void;
  addCalendarEvent: (event: Omit<CalendarEvent, 'id'>) => void;

  netWorthItems: NetWorthItem[];
  addNetWorthItem: (item: Omit<NetWorthItem, 'id' | 'updatedAt'>) => void;
  updateNetWorthItem: (id: string, value: number) => void;
  deleteNetWorthItem: (id: string) => void;

  notifications: AppNotification[];
  markNotificationRead: (id: string) => void;
  clearNotifications: () => void;

  achievements: Achievement[];

  // Risk Profile
  riskProfile: RiskClassification | null;
  saveRiskProfile: (answers: RiskProfileAnswers) => void;

  // Calculated Core Metrics
  totalBalance: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  monthlySavings: number;
  savingsRate: number;
  totalInvested: number;
  currentInvestmentValue: number;
  totalInvestmentReturns: number;
  investmentReturnPercent: number;
  availableBalance: number;
  totalAssets: number;
  totalLiabilities: number;
  netWorth: number;
  financialHealthScore: number;
  healthScoreBreakdown: {
    savingsScore: number;
    budgetScore: number;
    emergencyScore: number;
    debtScore: number;
    investmentScore: number;
  };

  // Modals & Assistant
  isAddTransactionOpen: boolean;
  setIsAddTransactionOpen: (open: boolean) => void;
  isAddInvestmentOpen: boolean;
  setIsAddInvestmentOpen: (open: boolean) => void;
  isAddGoalOpen: boolean;
  setIsAddGoalOpen: (open: boolean) => void;
  isAssistantOpen: boolean;
  setIsAssistantOpen: (open: boolean) => void;

  // System
  resetToSampleData: () => void;
  clearAllUserData: () => void;
  exportDataJSON: () => void;
  importDataJSON: (jsonData: string) => boolean;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'rupeeflow_finance_data_v2';

export const FinanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [isLandingPage, setIsLandingPage] = useState<boolean>(false);

  // Settings
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('rupeeflow_theme');
    return saved === 'dark';
  });
  const [currency, setCurrency] = useState<string>('INR');
  const [numberFormat, setNumberFormat] = useState<'indian' | 'international'>('indian');

  // Modals
  const [isAddTransactionOpen, setIsAddTransactionOpen] = useState(false);
  const [isAddInvestmentOpen, setIsAddInvestmentOpen] = useState(false);
  const [isAddGoalOpen, setIsAddGoalOpen] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  // Date Filtering
  const [dateRange, setDateRange] = useState<DateRangeFilter>('this_month');
  const [customStartDate, setCustomStartDate] = useState<string>('2026-08-01');
  const [customEndDate, setCustomEndDate] = useState<string>('2026-08-31');

  // Core Data Collections
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_tx`);
      return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
    } catch {
      return INITIAL_TRANSACTIONS;
    }
  });

  const [categoryBudgets, setCategoryBudgets] = useState<CategoryBudget[]>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_budgets`);
      return saved ? JSON.parse(saved) : INITIAL_CATEGORY_BUDGETS;
    } catch {
      return INITIAL_CATEGORY_BUDGETS;
    }
  });

  const [investments, setInvestments] = useState<Investment[]>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_investments`);
      return saved ? JSON.parse(saved) : INITIAL_INVESTMENTS;
    } catch {
      return INITIAL_INVESTMENTS;
    }
  });

  const [niftyOpportunities] = useState<NiftyStockOpportunity[]>(INITIAL_NIFTY_OPPORTUNITIES);

  const [goals, setGoals] = useState<FinancialGoal[]>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_goals`);
      return saved ? JSON.parse(saved) : INITIAL_GOALS;
    } catch {
      return INITIAL_GOALS;
    }
  });

  const [recurring, setRecurring] = useState<RecurringTransaction[]>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_recurring`);
      return saved ? JSON.parse(saved) : INITIAL_RECURRING;
    } catch {
      return INITIAL_RECURRING;
    }
  });

  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_calendar`);
      return saved ? JSON.parse(saved) : INITIAL_CALENDAR_EVENTS;
    } catch {
      return INITIAL_CALENDAR_EVENTS;
    }
  });

  const [netWorthItems, setNetWorthItems] = useState<NetWorthItem[]>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_networth`);
      return saved ? JSON.parse(saved) : INITIAL_NET_WORTH_ITEMS;
    } catch {
      return INITIAL_NET_WORTH_ITEMS;
    }
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_notifs`);
      return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
    } catch {
      return INITIAL_NOTIFICATIONS;
    }
  });

  const [achievements, setAchievements] = useState<Achievement[]>(INITIAL_ACHIEVEMENTS);

  const [riskProfile, setRiskProfile] = useState<RiskClassification | null>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_risk`);
      return saved ? JSON.parse(saved) : {
        type: 'Moderate',
        score: 65,
        title: 'Balanced Growth & Wealth Accumulation',
        description: 'You prioritize steady capital appreciation while retaining safe fixed-income shock absorbers.',
        suggestedAllocation: { equity: 55, mutualFunds: 25, gold: 10, fixedIncome: 10 },
        recommendedVehicles: ['NIFTY 50 Index Funds', 'Flexi Cap Mutual Funds', 'Sovereign Gold Bonds', 'PPF / Fixed Deposits'],
      };
    } catch {
      return null;
    }
  });

  // Dark Mode side-effect
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('rupeeflow_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('rupeeflow_theme', 'light');
    }
  }, [darkMode]);

  // Persist State to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(`${LOCAL_STORAGE_KEY}_tx`, JSON.stringify(transactions));
      localStorage.setItem(`${LOCAL_STORAGE_KEY}_budgets`, JSON.stringify(categoryBudgets));
      localStorage.setItem(`${LOCAL_STORAGE_KEY}_investments`, JSON.stringify(investments));
      localStorage.setItem(`${LOCAL_STORAGE_KEY}_goals`, JSON.stringify(goals));
      localStorage.setItem(`${LOCAL_STORAGE_KEY}_recurring`, JSON.stringify(recurring));
      localStorage.setItem(`${LOCAL_STORAGE_KEY}_calendar`, JSON.stringify(calendarEvents));
      localStorage.setItem(`${LOCAL_STORAGE_KEY}_networth`, JSON.stringify(netWorthItems));
      localStorage.setItem(`${LOCAL_STORAGE_KEY}_notifs`, JSON.stringify(notifications));
      if (riskProfile) {
        localStorage.setItem(`${LOCAL_STORAGE_KEY}_risk`, JSON.stringify(riskProfile));
      }
    } catch (e) {
      console.warn('Could not save to LocalStorage', e);
    }
  }, [transactions, categoryBudgets, investments, goals, recurring, calendarEvents, netWorthItems, notifications, riskProfile]);

  // Filter Transactions by Date Range
  const filteredTransactions = useMemo(() => {
    const today = new Date(2026, 7, 28); // Reference August 2026

    return transactions.filter(t => {
      const txDate = new Date(t.date);
      if (isNaN(txDate.getTime())) return true;

      switch (dateRange) {
        case 'this_month':
          return txDate.getFullYear() === 2026 && txDate.getMonth() === 7; // August 2026
        case 'last_month':
          return txDate.getFullYear() === 2026 && txDate.getMonth() === 6; // July 2026
        case 'last_3_months': {
          const threeMonthsAgo = new Date(2026, 4, 1);
          return txDate >= threeMonthsAgo && txDate <= today;
        }
        case 'last_6_months': {
          const sixMonthsAgo = new Date(2026, 1, 1);
          return txDate >= sixMonthsAgo && txDate <= today;
        }
        case 'this_year':
          return txDate.getFullYear() === 2026;
        case 'custom': {
          if (!customStartDate || !customEndDate) return true;
          const start = new Date(customStartDate);
          const end = new Date(customEndDate);
          return txDate >= start && txDate <= end;
        }
        default:
          return true;
      }
    });
  }, [transactions, dateRange, customStartDate, customEndDate]);

  // Financial Metrics Calculations
  const monthlyIncome = useMemo(() => {
    return filteredTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
  }, [filteredTransactions]);

  const monthlyExpenses = useMemo(() => {
    return filteredTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
  }, [filteredTransactions]);

  const monthlySavings = useMemo(() => {
    return Math.max(0, monthlyIncome - monthlyExpenses);
  }, [monthlyIncome, monthlyExpenses]);

  const savingsRate = useMemo(() => {
    if (monthlyIncome === 0) return 0;
    return Math.round((monthlySavings / monthlyIncome) * 100);
  }, [monthlySavings, monthlyIncome]);

  const totalInvested = useMemo(() => {
    return investments.reduce((sum, inv) => sum + inv.amountInvested, 0);
  }, [investments]);

  const currentInvestmentValue = useMemo(() => {
    return investments.reduce((sum, inv) => sum + inv.currentValue, 0);
  }, [investments]);

  const totalInvestmentReturns = useMemo(() => {
    return currentInvestmentValue - totalInvested;
  }, [currentInvestmentValue, totalInvested]);

  const investmentReturnPercent = useMemo(() => {
    if (totalInvested === 0) return 0;
    return Number(((totalInvestmentReturns / totalInvested) * 100).toFixed(1));
  }, [totalInvestmentReturns, totalInvested]);

  const totalAssets = useMemo(() => {
    return netWorthItems
      .filter(item => item.type === 'asset')
      .reduce((sum, item) => sum + item.value, 0);
  }, [netWorthItems]);

  const totalLiabilities = useMemo(() => {
    return netWorthItems
      .filter(item => item.type === 'liability')
      .reduce((sum, item) => sum + item.value, 0);
  }, [netWorthItems]);

  const netWorth = useMemo(() => {
    return totalAssets - totalLiabilities;
  }, [totalAssets, totalLiabilities]);

  const totalBalance = useMemo(() => {
    const cashAndBank = netWorthItems
      .filter(item => item.type === 'asset' && (item.category === 'Bank accounts' || item.category === 'Cash'))
      .reduce((sum, item) => sum + item.value, 0);
    return cashAndBank > 0 ? cashAndBank : 125000;
  }, [netWorthItems]);

  const availableBalance = useMemo(() => {
    return Math.max(0, totalBalance - monthlyExpenses);
  }, [totalBalance, monthlyExpenses]);

  // Financial Health Score Calculation (0 - 100)
  const healthScoreBreakdown = useMemo(() => {
    // 1. Savings Rate Score (Max 25): 20%+ gets full marks
    const savingsScore = Math.min(25, Math.round((savingsRate / 25) * 25));

    // 2. Budget Adherence Score (Max 20): Spent vs budget
    const totalBudgeted = categoryBudgets.reduce((s, b) => s + b.allocated, 0);
    const budgetRatio = totalBudgeted > 0 ? monthlyExpenses / totalBudgeted : 0.8;
    let budgetScore = 20;
    if (budgetRatio > 1.1) budgetScore = 5;
    else if (budgetRatio > 1.0) budgetScore = 12;
    else if (budgetRatio > 0.85) budgetScore = 17;

    // 3. Emergency Fund Score (Max 25): (Total cash / Essential expenses) -> 6 months = 25
    const essentialExpenses = Math.max(25000, monthlyExpenses * 0.7);
    const emergencyMonths = totalBalance / essentialExpenses;
    const emergencyScore = Math.min(25, Math.round((emergencyMonths / 6) * 25));

    // 4. Debt to Income / Asset Score (Max 15)
    const debtRatio = totalAssets > 0 ? totalLiabilities / totalAssets : 0;
    let debtScore = 15;
    if (debtRatio > 0.5) debtScore = 3;
    else if (debtRatio > 0.3) debtScore = 8;
    else if (debtRatio > 0.15) debtScore = 12;

    // 5. Investment Diversification (Max 15): Has 3+ types
    const uniqueTypes = new Set(investments.map(i => i.type)).size;
    const investmentScore = Math.min(15, uniqueTypes * 4);

    return {
      savingsScore,
      budgetScore,
      emergencyScore,
      debtScore,
      investmentScore,
    };
  }, [savingsRate, categoryBudgets, monthlyExpenses, totalBalance, totalAssets, totalLiabilities, investments]);

  const financialHealthScore = useMemo(() => {
    const total =
      healthScoreBreakdown.savingsScore +
      healthScoreBreakdown.budgetScore +
      healthScoreBreakdown.emergencyScore +
      healthScoreBreakdown.debtScore +
      healthScoreBreakdown.investmentScore;
    return Math.min(100, Math.max(10, total));
  }, [healthScoreBreakdown]);

  // Operations
  const addTransaction = (tx: Omit<Transaction, 'id'>) => {
    const newTx: Transaction = {
      ...tx,
      id: `tx-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    };
    setTransactions(prev => [newTx, ...prev]);

    // If expense, update category spent logic
    if (tx.type === 'expense') {
      const budget = categoryBudgets.find(b => b.category === tx.category);
      if (budget && budget.allocated) {
        const currentSpent = filteredTransactions
          .filter(t => t.type === 'expense' && t.category === tx.category)
          .reduce((sum, t) => sum + t.amount, 0) + tx.amount;
        if (currentSpent > budget.allocated) {
          // Trigger notification
          setNotifications(prev => [
            {
              id: `notif-${Date.now()}`,
              title: `${tx.category} Budget Exceeded`,
              message: `You spent ₹${currentSpent.toLocaleString('en-IN')}, exceeding your ₹${budget.allocated.toLocaleString('en-IN')} limit.`,
              type: 'alert',
              date: new Date().toISOString().split('T')[0],
              read: false,
              actionView: 'budget',
            },
            ...prev,
          ]);
        }
      }
    }
  };

  const updateTransaction = (id: string, updated: Partial<Transaction>) => {
    setTransactions(prev => prev.map(t => (t.id === id ? { ...t, ...updated } : t)));
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const updateBudget = (category: string, allocated: number) => {
    setCategoryBudgets(prev =>
      prev.map(b => (b.category === category ? { ...b, allocated } : b))
    );
  };

  const addInvestment = (inv: Omit<Investment, 'id'>) => {
    const newInv: Investment = {
      ...inv,
      id: `inv-${Date.now()}`,
    };
    setInvestments(prev => [...prev, newInv]);
  };

  const updateInvestment = (id: string, updated: Partial<Investment>) => {
    setInvestments(prev => prev.map(i => (i.id === id ? { ...i, ...updated } : i)));
  };

  const deleteInvestment = (id: string) => {
    setInvestments(prev => prev.filter(i => i.id !== id));
  };

  const addGoal = (goal: Omit<FinancialGoal, 'id'>) => {
    const newGoal: FinancialGoal = {
      ...goal,
      id: `goal-${Date.now()}`,
    };
    setGoals(prev => [...prev, newGoal]);
  };

  const updateGoal = (id: string, updated: Partial<FinancialGoal>) => {
    setGoals(prev => prev.map(g => (g.id === id ? { ...g, ...updated } : g)));
  };

  const deleteGoal = (id: string) => {
    setGoals(prev => prev.filter(g => g.id !== id));
  };

  const addRecurring = (rec: Omit<RecurringTransaction, 'id'>) => {
    const newRec: RecurringTransaction = {
      ...rec,
      id: `rec-${Date.now()}`,
    };
    setRecurring(prev => [...prev, newRec]);
  };

  const toggleRecurring = (id: string) => {
    setRecurring(prev =>
      prev.map(r => (r.id === id ? { ...r, active: !r.active } : r))
    );
  };

  const deleteRecurring = (id: string) => {
    setRecurring(prev => prev.filter(r => r.id !== id));
  };

  const toggleCalendarEventStatus = (id: string) => {
    setCalendarEvents(prev =>
      prev.map(e =>
        e.id === id
          ? { ...e, status: e.status === 'paid' ? 'pending' : 'paid' }
          : e
      )
    );
  };

  const addCalendarEvent = (event: Omit<CalendarEvent, 'id'>) => {
    const newEvent: CalendarEvent = {
      ...event,
      id: `cal-${Date.now()}`,
    };
    setCalendarEvents(prev => [...prev, newEvent]);
  };

  const addNetWorthItem = (item: Omit<NetWorthItem, 'id' | 'updatedAt'>) => {
    const newItem: NetWorthItem = {
      ...item,
      id: `nw-${Date.now()}`,
      updatedAt: new Date().toISOString().split('T')[0],
    };
    setNetWorthItems(prev => [...prev, newItem]);
  };

  const updateNetWorthItem = (id: string, value: number) => {
    setNetWorthItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, value, updatedAt: new Date().toISOString().split('T')[0] }
          : item
      )
    );
  };

  const deleteNetWorthItem = (id: string) => {
    setNetWorthItems(prev => prev.filter(item => item.id !== id));
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const saveRiskProfile = (answers: RiskProfileAnswers) => {
    // Score calculation
    let score = 50;
    if (answers.ageRange === '< 25' || answers.ageRange === '25 - 35') score += 15;
    if (answers.investmentHorizon === '7+ Years' || answers.investmentHorizon === '5 - 7 Years') score += 15;
    if (answers.riskTolerance === 'High' || answers.riskTolerance === 'Very High') score += 20;
    if (answers.experienceLevel === 'Experienced' || answers.experienceLevel === 'Advanced') score += 10;
    if (answers.riskTolerance === 'Low') score -= 25;
    if (answers.investmentHorizon === '< 2 Years') score -= 20;

    let classification: RiskClassification;
    if (score >= 70) {
      classification = {
        type: 'Aggressive',
        score,
        title: 'Capital Maximizer & High-Growth Strategy',
        description: 'You have a long time horizon and high tolerance for market fluctuations, allowing aggressive equity compounding.',
        suggestedAllocation: { equity: 70, mutualFunds: 20, gold: 5, fixedIncome: 5 },
        recommendedVehicles: ['NIFTY Mid & Small Cap Index Funds', 'Direct Large Cap Equities', 'Thematic Tech/EV Funds', 'Flexi Cap SIPs'],
      };
    } else if (score >= 45) {
      classification = {
        type: 'Moderate',
        score,
        title: 'Balanced Growth & Wealth Accumulation',
        description: 'You seek dependable capital growth while keeping sensible fixed-income safety buffers.',
        suggestedAllocation: { equity: 50, mutualFunds: 30, gold: 10, fixedIncome: 10 },
        recommendedVehicles: ['NIFTY 50 Index ETFs', 'Multi-Asset Allocation Funds', 'Sovereign Gold Bonds', 'PPF & High-Yield FDs'],
      };
    } else {
      classification = {
        type: 'Conservative',
        score,
        title: 'Capital Preservation & Steady Income',
        description: 'You prioritize security of principal and predictable cash flows over aggressive volatility.',
        suggestedAllocation: { equity: 20, mutualFunds: 20, gold: 15, fixedIncome: 45 },
        recommendedVehicles: ['Senior Citizen / Bank Fixed Deposits', 'Short Duration Debt Funds', 'RBI Floating Rate Bonds', 'Conservative Hybrid Funds'],
      };
    }

    setRiskProfile(classification);
  };

  const resetToSampleData = () => {
    setTransactions(INITIAL_TRANSACTIONS);
    setCategoryBudgets(INITIAL_CATEGORY_BUDGETS);
    setInvestments(INITIAL_INVESTMENTS);
    setGoals(INITIAL_GOALS);
    setRecurring(INITIAL_RECURRING);
    setCalendarEvents(INITIAL_CALENDAR_EVENTS);
    setNetWorthItems(INITIAL_NET_WORTH_ITEMS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setAchievements(INITIAL_ACHIEVEMENTS);
  };

  const clearAllUserData = () => {
    setTransactions([]);
    setInvestments([]);
    setGoals([]);
    setRecurring([]);
    setCalendarEvents([]);
    setNetWorthItems([]);
    setNotifications([]);
  };

  const exportDataJSON = () => {
    const backup = {
      transactions,
      categoryBudgets,
      investments,
      goals,
      recurring,
      calendarEvents,
      netWorthItems,
      riskProfile,
      exportedAt: new Date().toISOString(),
    };
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(backup, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `rupeeflow_finance_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const importDataJSON = (jsonData: string): boolean => {
    try {
      const data = JSON.parse(jsonData);
      if (data.transactions) setTransactions(data.transactions);
      if (data.categoryBudgets) setCategoryBudgets(data.categoryBudgets);
      if (data.investments) setInvestments(data.investments);
      if (data.goals) setGoals(data.goals);
      if (data.recurring) setRecurring(data.recurring);
      if (data.calendarEvents) setCalendarEvents(data.calendarEvents);
      if (data.netWorthItems) setNetWorthItems(data.netWorthItems);
      if (data.riskProfile) setRiskProfile(data.riskProfile);
      return true;
    } catch {
      return false;
    }
  };

  return (
    <FinanceContext.Provider
      value={{
        currentView,
        setCurrentView,
        isLandingPage,
        setIsLandingPage,
        darkMode,
        setDarkMode,
        currency,
        setCurrency,
        numberFormat,
        setNumberFormat,
        dateRange,
        setDateRange,
        customStartDate,
        setCustomStartDate,
        customEndDate,
        setCustomEndDate,
        transactions,
        filteredTransactions,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        categoryBudgets,
        updateBudget,
        investments,
        addInvestment,
        updateInvestment,
        deleteInvestment,
        niftyOpportunities,
        goals,
        addGoal,
        updateGoal,
        deleteGoal,
        recurring,
        addRecurring,
        toggleRecurring,
        deleteRecurring,
        calendarEvents,
        toggleCalendarEventStatus,
        addCalendarEvent,
        netWorthItems,
        addNetWorthItem,
        updateNetWorthItem,
        deleteNetWorthItem,
        notifications,
        markNotificationRead,
        clearNotifications,
        achievements,
        riskProfile,
        saveRiskProfile,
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
        totalAssets,
        totalLiabilities,
        netWorth,
        financialHealthScore,
        healthScoreBreakdown,
        isAddTransactionOpen,
        setIsAddTransactionOpen,
        isAddInvestmentOpen,
        setIsAddInvestmentOpen,
        isAddGoalOpen,
        setIsAddGoalOpen,
        isAssistantOpen,
        setIsAssistantOpen,
        resetToSampleData,
        clearAllUserData,
        exportDataJSON,
        importDataJSON,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};
