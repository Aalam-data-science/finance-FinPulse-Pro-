/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import {
  ActivePage,
  Income,
  Expense,
  Budget,
  SavingsGoal,
  InvestmentAsset,
  Liability,
  Bill,
  Notification,
  UserProfile,
  AppSettings,
} from './types';
import {
  getLocalStorage,
  setLocalStorage,
  initializeStorage,
  DEFAULT_PROFILE,
  DEFAULT_SETTINGS,
} from './utils/mockData';

// Component imports
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import LoginPage from './components/LoginPage';
import DashboardView from './components/DashboardView';
import IncomeView from './components/IncomeView';
import ExpenseView from './components/ExpenseView';
import BudgetView from './components/BudgetView';
import SavingsView from './components/SavingsView';
import InvestmentsView from './components/InvestmentsView';
import NetWorthView from './components/NetWorthView';
import AnalyticsView from './components/AnalyticsView';
import CalendarView from './components/CalendarView';
import ReportsView from './components/ReportsView';
import NotificationsView from './components/NotificationsView';
import SettingsView from './components/SettingsView';
import Toast, { ToastMessage } from './components/UI/Toast';

export default function App() {
  // Navigation states
  const [activePage, setActivePage] = useState<ActivePage>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Core financial state arrays
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [incomes, setIncomes] = useState<Income[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>([]);
  const [assets, setAssets] = useState<InvestmentAsset[]>([]);
  const [liabilities, setLiabilities] = useState<Liability[]>([]);
  const [bills, setBills] = useState<Bill[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Toast notifications state
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Initialize data on mount
  useEffect(() => {
    // Run seed routine if needed
    initializeStorage(false);

    // Retrieve values from LocalStorage
    setProfile(getLocalStorage('apex_profile', DEFAULT_PROFILE));
    setSettings(getLocalStorage('apex_settings', DEFAULT_SETTINGS));
    setIncomes(getLocalStorage('apex_incomes', []));
    setExpenses(getLocalStorage('apex_expenses', []));
    setBudgets(getLocalStorage('apex_budgets', []));
    setSavingsGoals(getLocalStorage('apex_savings_goals', []));
    setAssets(getLocalStorage('apex_assets', []));
    setLiabilities(getLocalStorage('apex_liabilities', []));
    setBills(getLocalStorage('apex_bills', []));
    setNotifications(getLocalStorage('apex_notifications', []));
  }, []);

  // Toast trigger helper
  const addToast = (message: string, type: 'success' | 'warning' | 'info' | 'error') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // General state persist helpers
  const updateProfileState = (updated: UserProfile) => {
    setProfile(updated);
    setLocalStorage('apex_profile', updated);
  };

  const updateSettingsState = (updated: AppSettings) => {
    setSettings(updated);
    setLocalStorage('apex_settings', updated);
  };

  const updateIncomesState = (updated: Income[]) => {
    setIncomes(updated);
    setLocalStorage('apex_incomes', updated);
  };

  const updateExpensesState = (updated: Expense[]) => {
    setExpenses(updated);
    setLocalStorage('apex_expenses', updated);
  };

  const updateBudgetsState = (updated: Budget[]) => {
    setBudgets(updated);
    setLocalStorage('apex_budgets', updated);
  };

  const updateSavingsState = (updated: SavingsGoal[]) => {
    setSavingsGoals(updated);
    setLocalStorage('apex_savings_goals', updated);
  };

  const updateAssetsState = (updated: InvestmentAsset[]) => {
    setAssets(updated);
    setLocalStorage('apex_assets', updated);
  };

  const updateLiabilitiesState = (updated: Liability[]) => {
    setLiabilities(updated);
    setLocalStorage('apex_liabilities', updated);
  };

  const updateNotificationsState = (updated: Notification[]) => {
    setNotifications(updated);
    setLocalStorage('apex_notifications', updated);
  };

  // State actions: Incomes
  const handleAddIncome = (income: Omit<Income, 'id'>) => {
    const id = 'inc-' + Math.random().toString(36).substr(2, 9);
    const updated = [{ ...income, id }, ...incomes];
    updateIncomesState(updated);
    addToast('Income stream logged successfully.', 'success');
  };

  const handleEditIncome = (id: string, updatedFields: Partial<Income>) => {
    const updated = incomes.map((i) => (i.id === id ? { ...i, ...updatedFields } : i));
    updateIncomesState(updated);
    addToast('Income record updated.', 'success');
  };

  const handleDeleteIncome = (id: string) => {
    const updated = incomes.filter((i) => i.id !== id);
    updateIncomesState(updated);
    addToast('Income stream removed.', 'warning');
  };

  // State actions: Expenses
  const handleAddExpense = (expense: Omit<Expense, 'id'>) => {
    const id = 'exp-' + Math.random().toString(36).substr(2, 9);
    const updated = [{ ...expense, id }, ...expenses];
    updateExpensesState(updated);

    // Track budget spent update automatically
    const updatedBudgets = budgets.map((b) => {
      if (b.category === expense.category || b.category === 'Total') {
        const nextSpent = b.spent + expense.amount;
        if (nextSpent > b.limit) {
          // Trigger automatic system notification for budget alert
          const notId = 'not-' + Math.random().toString(36).substr(2, 9);
          const newNot: Notification = {
            id: notId,
            title: `Budget Limit Breached: ${b.category}`,
            message: `Warning: Category "${b.category}" has breached its specified limit of $${b.limit}. Spent to date: $${nextSpent}.`,
            type: 'warning',
            timestamp: new Date().toISOString(),
            read: false,
          };
          updateNotificationsState([newNot, ...notifications]);
          addToast(`Budget Alert: Category "${b.category}" exceeded limit!`, 'error');
        }
        return { ...b, spent: nextSpent };
      }
      return b;
    });
    updateBudgetsState(updatedBudgets);
    addToast('Expense entry logged successfully.', 'success');
  };

  const handleEditExpense = (id: string, updatedFields: Partial<Expense>) => {
    const original = expenses.find((e) => e.id === id);
    if (!original) return;

    const diff = (updatedFields.amount ?? original.amount) - original.amount;

    const updated = expenses.map((e) => (e.id === id ? { ...e, ...updatedFields } : e));
    updateExpensesState(updated);

    if (diff !== 0) {
      const cat = updatedFields.category ?? original.category;
      const updatedBudgets = budgets.map((b) => {
        if (b.category === cat || b.category === 'Total') {
          return { ...b, spent: b.spent + diff };
        }
        return b;
      });
      updateBudgetsState(updatedBudgets);
    }

    addToast('Expense record updated.', 'success');
  };

  const handleDeleteExpense = (id: string) => {
    const original = expenses.find((e) => e.id === id);
    if (!original) return;

    const updated = expenses.filter((e) => e.id !== id);
    updateExpensesState(updated);

    // Re-adjust budget thresholds
    const updatedBudgets = budgets.map((b) => {
      if (b.category === original.category || b.category === 'Total') {
        return { ...b, spent: Math.max(0, b.spent - original.amount) };
      }
      return b;
    });
    updateBudgetsState(updatedBudgets);

    addToast('Expense record deleted.', 'warning');
  };

  // State actions: Budgets
  const handleEditBudgetLimit = (category: string, nextLimit: number) => {
    const updated = budgets.map((b) => (b.category === category ? { ...b, limit: nextLimit } : b));
    updateBudgetsState(updated);
    addToast(`Budget threshold for "${category}" adjusted to $${nextLimit}.`, 'success');
  };

  const handleAddBudgetLimit = (category: string, limit: number) => {
    const id = 'bud-' + Math.random().toString(36).substr(2, 9);
    const spent = expenses.filter(e => e.category === category).reduce((sum, item) => sum + item.amount, 0);
    const updated = [...budgets, { id, category, limit, spent, period: 'monthly' as const }];
    updateBudgetsState(updated);
    addToast(`New budget category limit established for "${category}".`, 'success');
  };

  // State actions: Savings Goals
  const handleAddGoal = (goal: Omit<SavingsGoal, 'id'>) => {
    const id = 'sav-' + Math.random().toString(36).substr(2, 9);
    const updated = [...savingsGoals, { ...goal, id }];
    updateSavingsState(updated);
    addToast('Savings target established.', 'success');
  };

  const handleEditGoal = (id: string, updatedFields: Partial<SavingsGoal>) => {
    const updated = savingsGoals.map((g) => (g.id === id ? { ...g, ...updatedFields } : g));
    updateSavingsState(updated);
    addToast('Savings goal parameters modified.', 'success');
  };

  const handleInjectSavings = (id: string, contributionAmount: number) => {
    const updated = savingsGoals.map((g) => {
      if (g.id === id) {
        const nextAmt = g.currentAmount + contributionAmount;
        if (nextAmt >= g.targetAmount) {
          // Trigger milestone achievements notification
          const notId = 'not-' + Math.random().toString(36).substr(2, 9);
          const newNot: Notification = {
            id: notId,
            title: `Savings Goal Accomplished: ${g.name}`,
            message: `Congratulations! You have completed 100% of your savings target for "${g.name}" ($${g.targetAmount}). Great discipline.`,
            type: 'success',
            timestamp: new Date().toISOString(),
            read: false,
          };
          updateNotificationsState([newNot, ...notifications]);
          addToast(`Target Acquired: Completed goal "${g.name}"!`, 'success');
        }
        return { ...g, currentAmount: nextAmt };
      }
      return g;
    });
    updateSavingsState(updated);
    addToast(`Fund contribution of $${contributionAmount} processed successfully.`, 'success');
  };

  // State actions: Assets & Liabilities
  const handleAddAsset = (asset: Omit<InvestmentAsset, 'id'>) => {
    const id = 'ast-' + Math.random().toString(36).substr(2, 9);
    const updated = [...assets, { ...asset, id }];
    updateAssetsState(updated);
    addToast('Sovereign asset logged.', 'success');
  };

  const handleEditAsset = (id: string, updatedFields: Partial<InvestmentAsset>) => {
    const updated = assets.map((a) => (a.id === id ? { ...a, ...updatedFields } : a));
    updateAssetsState(updated);
    addToast('Asset details modified.', 'success');
  };

  const handleDeleteAsset = (id: string) => {
    const updated = assets.filter((a) => a.id !== id);
    updateAssetsState(updated);
    addToast('Asset removed from ledger.', 'warning');
  };

  const handleAddLiability = (liability: Omit<Liability, 'id'>) => {
    const id = 'lia-' + Math.random().toString(36).substr(2, 9);
    const updated = [...liabilities, { ...liability, id }];
    updateLiabilitiesState(updated);
    addToast('Liability debt log processed.', 'success');
  };

  const handleEditLiability = (id: string, updatedFields: Partial<Liability>) => {
    const updated = liabilities.map((l) => (l.id === id ? { ...l, ...updatedFields } : l));
    updateLiabilitiesState(updated);
    addToast('Liability details modified.', 'success');
  };

  const handleDeleteLiability = (id: string) => {
    const updated = liabilities.filter((l) => l.id !== id);
    updateLiabilitiesState(updated);
    addToast('Debt liability cleared from ledger.', 'warning');
  };

  // State actions: Notifications
  const handleMarkNotificationRead = (id: string) => {
    const updated = notifications.map((n) => (n.id === id ? { ...n, read: true } : n));
    updateNotificationsState(updated);
  };

  const handleMarkAllNotificationsRead = () => {
    const updated = notifications.map((n) => ({ ...n, read: true }));
    updateNotificationsState(updated);
    addToast('All system logs marked acknowledged.', 'info');
  };

  const handleClearNotifications = () => {
    updateNotificationsState([]);
    addToast('System logs flushed.', 'info');
  };

  // State actions: System Profile, Settings and Reset/Seeding
  const handleUpdateProfile = (updatedFields: Partial<UserProfile>) => {
    updateProfileState({ ...profile, ...updatedFields });
  };

  const handleUpdateSettings = (updatedFields: Partial<AppSettings>) => {
    updateSettingsState({ ...settings, ...updatedFields });
  };

  const handleResetData = (forceSeeded: boolean) => {
    initializeStorage(true);
    if (forceSeeded) {
      window.location.reload();
    } else {
      updateProfileState(DEFAULT_PROFILE);
      updateSettingsState(DEFAULT_SETTINGS);
      updateIncomesState([]);
      updateExpensesState([]);
      updateBudgetsState([]);
      updateSavingsState([]);
      updateAssetsState([]);
      updateLiabilitiesState([]);
      updateNotificationsState([]);
      window.location.reload();
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-100 font-sans antialiased overflow-x-hidden selection:bg-indigo-500/20 selection:text-indigo-200">
      {/* 1. TOAST COMPONENT GRID */}
      <Toast toasts={toasts} onClose={removeToast} />

      {/* 2. SIDEBAR NAVIGATION */}
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        unreadNotifications={unreadCount}
      />

      {/* 3. MAIN WORKSPACE CONTAINER */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header
          activePage={activePage}
          setActivePage={setActivePage}
          profile={profile}
          theme={settings.theme}
          setTheme={(t) => updateSettingsState({ ...settings, theme: t })}
          onSearchClick={() => addToast('Search Registry is fully indexed. Type in any search bar to filter entries.', 'info')}
          onQuickAddClick={() => addToast('Select corresponding streams or outflows ledger to record transactions.', 'info')}
          unreadNotifications={unreadCount}
        />

        <main className={`flex-1 overflow-y-auto ${settings.compactMode ? 'p-3 space-y-3' : 'p-6 space-y-6'}`}>
          {activePage === 'dashboard' && (
            <DashboardView
              incomes={incomes}
              expenses={expenses}
              budgets={budgets}
              savingsGoals={savingsGoals}
              assets={assets}
              liabilities={liabilities}
              bills={bills}
              profile={profile}
              setActivePage={(page) => setActivePage(page as ActivePage)}
              onPayBill={(billId) => {
                const updatedBills = bills.map(b => b.id === billId ? { ...b, status: 'paid' as const } : b);
                setBills(updatedBills);
                setLocalStorage('apex_bills', updatedBills);
                
                // Add expense item automatically for this bill!
                const matchedBill = bills.find(b => b.id === billId);
                if (matchedBill) {
                  handleAddExpense({
                    amount: matchedBill.amount,
                    category: 'Bills',
                    date: new Date().toISOString().split('T')[0],
                    description: `Settle Autodebit: ${matchedBill.name}`,
                    merchant: 'Apex Automated Settlement'
                  });
                }
              }}
            />
          )}

          {activePage === 'income' && (
            <IncomeView
              incomes={incomes}
              profile={profile}
              onAddIncome={handleAddIncome}
              onEditIncome={handleEditIncome}
              onDeleteIncome={handleDeleteIncome}
            />
          )}

          {activePage === 'expenses' && (
            <ExpenseView
              expenses={expenses}
              budgets={budgets}
              profile={profile}
              onAddExpense={handleAddExpense}
              onEditExpense={handleEditExpense}
              onDeleteExpense={handleDeleteExpense}
            />
          )}

          {activePage === 'budgets' && (
            <BudgetView
              budgets={budgets}
              expenses={expenses}
              profile={profile}
              onUpdateBudgetLimit={(id, nextLimit) => {
                const updated = budgets.map(b => b.id === id ? { ...b, limit: nextLimit } : b);
                updateBudgetsState(updated);
                addToast(`Budget threshold updated.`, 'success');
              }}
              onAddBudget={(newB) => {
                const id = 'bud-' + Math.random().toString(36).substr(2, 9);
                updateBudgetsState([...budgets, { ...newB, id }]);
                addToast(`New budget limit established.`, 'success');
              }}
            />
          )}

          {activePage === 'savings' && (
            <SavingsView
              savingsGoals={savingsGoals}
              profile={profile}
              onAddSavingsGoal={(goal) => {
                const id = 'sav-' + Math.random().toString(36).substr(2, 9);
                updateSavingsState([...savingsGoals, { ...goal, id }]);
                addToast('Savings target formulated.', 'success');
              }}
              onEditSavingsGoal={(id, updated) => {
                const nextGoals = savingsGoals.map(g => {
                  if (g.id === id) {
                    const nextAmt = updated.currentAmount !== undefined ? updated.currentAmount : g.currentAmount;
                    if (nextAmt >= g.targetAmount && g.currentAmount < g.targetAmount) {
                      // Trigger milestone alert
                      const notId = 'not-' + Math.random().toString(36).substr(2, 9);
                      const newNot: Notification = {
                        id: notId,
                        title: `Target Complete: ${g.name}`,
                        message: `Congratulations! Your capital target for "${g.name}" has achieved 100%.`,
                        type: 'success',
                        timestamp: new Date().toISOString(),
                        read: false,
                      };
                      updateNotificationsState([newNot, ...notifications]);
                    }
                    return { ...g, ...updated };
                  }
                  return g;
                });
                updateSavingsState(nextGoals);
                addToast('Savings target modified.', 'success');
              }}
              onDeleteSavingsGoal={(id) => {
                updateSavingsState(savingsGoals.filter(g => g.id !== id));
                addToast('Savings target cleared.', 'warning');
              }}
            />
          )}

          {activePage === 'investments' && (
            <InvestmentsView
              assets={assets}
              liabilities={liabilities}
              profile={profile}
              onAddAsset={handleAddAsset}
              onEditAsset={handleEditAsset}
              onDeleteAsset={handleDeleteAsset}
              onAddLiability={handleAddLiability}
              onEditLiability={handleEditLiability}
              onDeleteLiability={handleDeleteLiability}
            />
          )}

          {activePage === 'networth' && (
            <NetWorthView
              incomes={incomes}
              expenses={expenses}
              assets={assets}
              liabilities={liabilities}
              profile={profile}
            />
          )}

          {activePage === 'analytics' && (
            <AnalyticsView
              incomes={incomes}
              expenses={expenses}
              budgets={budgets}
              savingsGoals={savingsGoals}
              assets={assets}
              liabilities={liabilities}
            />
          )}

          {activePage === 'calendar' && (
            <CalendarView
              bills={bills}
              savingsGoals={savingsGoals}
              profile={profile}
            />
          )}

          {activePage === 'reports' && (
            <ReportsView
              incomes={incomes}
              expenses={expenses}
              budgets={budgets}
              savingsGoals={savingsGoals}
              assets={assets}
              liabilities={liabilities}
              profile={profile}
              addToast={addToast}
            />
          )}

          {activePage === 'notifications' && (
            <NotificationsView
              notifications={notifications}
              onMarkRead={handleMarkNotificationRead}
              onMarkAllRead={handleMarkAllNotificationsRead}
              onClearNotifications={handleClearNotifications}
            />
          )}

          {activePage === 'settings' && (
            <SettingsView
              profile={profile}
              settings={settings}
              onUpdateProfile={handleUpdateProfile}
              onUpdateSettings={handleUpdateSettings}
              onResetData={handleResetData}
              addToast={addToast}
            />
          )}
        </main>
      </div>
    </div>
  );
}
