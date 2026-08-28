export type TransactionType = 'income' | 'expense';

export type TransactionCategory =
  | 'Food & Dining'
  | 'Housing & Rent'
  | 'Utilities'
  | 'Transportation'
  | 'Shopping'
  | 'Healthcare'
  | 'Entertainment'
  | 'Subscriptions'
  | 'Education'
  | 'Travel'
  | 'Salary'
  | 'Freelance'
  | 'Investments'
  | 'Rental Income'
  | 'Business'
  | 'Other Expense'
  | 'Other Income'
  | string;

export type PaymentMethod = 
  | 'UPI' 
  | 'Credit Card' 
  | 'Debit Card' 
  | 'Net Banking' 
  | 'Cash' 
  | 'Auto-Debit';

export type DefaultCategory =
  | 'Food'
  | 'Groceries'
  | 'Rent'
  | 'Utilities'
  | 'Transportation'
  | 'Shopping'
  | 'Entertainment'
  | 'Education'
  | 'Healthcare'
  | 'Travel'
  | 'Subscriptions'
  | 'EMI/Loans'
  | 'Insurance'
  | 'Investments'
  | 'Salary'
  | 'Freelance'
  | 'Dividend'
  | 'Business'
  | 'Other';

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: string;
  paymentMethod: PaymentMethod;
  date: string; // YYYY-MM-DD
  notes?: string;
  isRecurring?: boolean;
  tags?: string[];
}

export interface CategoryBudget {
  category: string;
  allocated: number;
  spent?: number;
  color?: string;
  icon?: string;
}

export type InvestmentType =
  | 'Stocks'
  | 'Mutual Funds'
  | 'ETFs'
  | 'Index Funds'
  | 'Fixed Deposits'
  | 'Gold'
  | 'Bonds'
  | 'SIPs'
  | 'PPF'
  | 'NPS'
  | 'Other';

export interface Investment {
  id: string;
  name: string;
  type: InvestmentType;
  amountInvested: number;
  currentValue: number;
  purchaseDate: string; // YYYY-MM-DD
  quantity?: number;
  avgPrice?: number;
  currentPrice?: number;
  notes?: string;
  sector?: string;
  isinOrSymbol?: string;
}

export interface FinancialGoal {
  id: string;
  title: string;
  category: 'Emergency Fund' | 'New Laptop' | 'Car' | 'House' | 'Education' | 'Vacation' | 'Retirement' | 'Business' | 'Custom';
  targetAmount: number;
  currentAmount: number;
  targetDate: string; // YYYY-MM-DD
  monthlyContribution?: number;
  notes?: string;
}

export interface RecurringTransaction {
  id: string;
  title: string;
  amount: number;
  category: string;
  frequency: 'Monthly' | 'Yearly' | 'Quarterly' | 'Weekly';
  nextDueDate: string; // YYYY-MM-DD
  paymentMethod: PaymentMethod;
  isSubscription?: boolean;
  active: boolean;
  platformUrl?: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  amount: number;
  type: 'bill' | 'sip' | 'emi' | 'salary' | 'insurance' | 'reminder';
  status: 'pending' | 'paid';
  category: string;
}

export interface NetWorthItem {
  id: string;
  name: string;
  type: 'asset' | 'liability';
  category: 
    | 'Cash' 
    | 'Bank accounts' 
    | 'Stocks' 
    | 'Mutual funds' 
    | 'Gold' 
    | 'Property' 
    | 'Credit card debt' 
    | 'Personal loans' 
    | 'Home loans' 
    | 'Vehicle loans' 
    | 'Other assets' 
    | 'Other liabilities';
  value: number;
  updatedAt: string;
}

export interface NiftyStockOpportunity {
  id: string;
  symbol: string;
  name: string;
  sector: string;
  currentPrice: number;
  dailyChange: number;
  dailyChangePercent: number;
  marketCap: string; // e.g. "₹14.2 Lakh Cr"
  peRatio: number;
  pbRatio: number;
  roe: number;
  trend: 'Positive' | 'Neutral' | 'Volatile';
  riskLevel: 'Low' | 'Medium' | 'High';
  whyConsider: string;
  importantRisks: string[];
  suggestedHorizon: string; // e.g. "3-5 Years"
  lastUpdated: string;
}

export interface RiskProfileAnswers {
  ageRange: string;
  investmentHorizon: string;
  monthlyInvestment: number;
  financialGoal: string;
  emergencySavings: string;
  riskTolerance: string;
  experienceLevel: string;
}

export interface RiskClassification {
  type: 'Conservative' | 'Moderate' | 'Aggressive';
  score: number; // 0-100
  title: string;
  description: string;
  suggestedAllocation: {
    equity: number;
    mutualFunds: number;
    gold: number;
    fixedIncome: number;
  };
  recommendedVehicles: string[];
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'alert';
  date: string;
  read: boolean;
  actionView?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  progress: number; // 0 to 100
}

export type ViewType =
  | 'landing'
  | 'dashboard'
  | 'expenses'
  | 'income'
  | 'monthly-expense'
  | 'spending-analysis'
  | 'budget'
  | 'investments'
  | 'nifty-opportunities'
  | 'risk-profile'
  | 'goals'
  | 'emergency-calc'
  | 'currency'
  | 'net-worth'
  | 'subscriptions'
  | 'calendar'
  | 'calculators'
  | 'reports'
  | 'finance-ai'
  | 'settings';
