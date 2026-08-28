import React, { useState } from 'react';
import { FinanceProvider, useFinance } from './context/FinanceContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { ExpenseTrackerView } from './components/ExpenseTrackerView';
import { MonthlyExpenseView } from './components/MonthlyExpenseView';
import { SpendingInsightsView } from './components/SpendingInsightsView';
import { BudgetPlannerView } from './components/BudgetPlannerView';
import { InvestmentsView } from './components/InvestmentsView';
import { NiftyOpportunitiesView } from './components/NiftyOpportunitiesView';
import { RiskProfileView } from './components/RiskProfileView';
import { GoalsView } from './components/GoalsView';
import { EmergencyCalculatorView } from './components/EmergencyCalculatorView';
import { CurrencyConverterView } from './components/CurrencyConverterView';
import { NetWorthView } from './components/NetWorthView';
import { SubscriptionsView } from './components/SubscriptionsView';
import { FinancialCalendarView } from './components/FinancialCalendarView';
import { CalculatorsView } from './components/CalculatorsView';
import { ReportsView } from './components/ReportsView';
import { SettingsView } from './components/SettingsView';
import { LandingPage } from './components/LandingPage';
import { FinanceAIAssistant } from './components/FinanceAIAssistant';
import { AddTransactionModal } from './components/Modals/AddTransactionModal';
import { AddInvestmentModal } from './components/Modals/AddInvestmentModal';
import { AddGoalModal } from './components/Modals/AddGoalModal';
import { Sparkles } from 'lucide-react';

const AppContent: React.FC = () => {
  const { currentView, isAIAssistantOpen, setIsAIAssistantOpen } = useFinance();
  const [showLanding, setShowLanding] = useState(false);

  if (showLanding) {
    return <LandingPage onEnterApp={() => setShowLanding(false)} />;
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView />;
      case 'expenses':
        return <ExpenseTrackerView />;
      case 'monthly-expense':
        return <MonthlyExpenseView />;
      case 'insights':
        return <SpendingInsightsView />;
      case 'budgets':
        return <BudgetPlannerView />;
      case 'investments':
        return <InvestmentsView />;
      case 'nifty-opportunities':
        return <NiftyOpportunitiesView />;
      case 'risk-profile':
        return <RiskProfileView />;
      case 'goals':
        return <GoalsView />;
      case 'emergency-calc':
        return <EmergencyCalculatorView />;
      case 'currency':
        return <CurrencyConverterView />;
      case 'networth':
        return <NetWorthView />;
      case 'subscriptions':
        return <SubscriptionsView />;
      case 'calendar':
        return <FinancialCalendarView />;
      case 'calculators':
        return <CalculatorsView />;
      case 'reports':
        return <ReportsView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#F9FAFB] dark:bg-[#0B0F17] text-[#111827] dark:text-slate-100 font-sans selection:bg-[#E5E7EB] transition-colors duration-150">
      {/* Sidebar Navigation */}
      <Sidebar onOpenLanding={() => setShowLanding(true)} />

      {/* Main App Layout Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Top Header */}
        <Header />

        {/* Scrollable View Content Container */}
        <main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6 pb-20 max-w-7xl w-full mx-auto">
          {renderCurrentView()}
        </main>
      </div>

      {/* Floating AI Assistant Trigger Pill */}
      <button
        onClick={() => setIsAIAssistantOpen(true)}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#111827] dark:bg-white text-white dark:text-[#111827] text-xs font-semibold shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all border border-black/10 dark:border-white/10"
        title="Open Finance AI Assistant"
      >
        <Sparkles size={14} className="text-emerald-400 dark:text-indigo-600" />
        <span>Ask Finance AI</span>
      </button>

      {/* Modals */}
      <AddTransactionModal />
      <AddInvestmentModal />
      <AddGoalModal />
      <FinanceAIAssistant
        isOpen={isAIAssistantOpen}
        onClose={() => setIsAIAssistantOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <FinanceProvider>
      <AppContent />
    </FinanceProvider>
  );
}
