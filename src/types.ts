/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ActivePage =
  | 'dashboard'
  | 'income'
  | 'expenses'
  | 'budgets'
  | 'savings'
  | 'investments'
  | 'networth'
  | 'reports'
  | 'analytics'
  | 'calendar'
  | 'notifications'
  | 'settings'
  | 'profile';

export type IncomeCategory =
  | 'Salary'
  | 'Business'
  | 'Freelancing'
  | 'Rental Income'
  | 'Interest'
  | 'Other Income';

export interface Income {
  id: string;
  amount: number;
  category: IncomeCategory;
  date: string;
  description: string;
  reference?: string;
}

export type ExpenseCategory =
  | 'Food'
  | 'Travel'
  | 'Medical'
  | 'Shopping'
  | 'Entertainment'
  | 'Education'
  | 'Bills'
  | 'Fuel'
  | 'Investment'
  | 'Others';

export interface Expense {
  id: string;
  amount: number;
  category: ExpenseCategory;
  date: string;
  description: string;
  merchant?: string;
}

export interface Budget {
  id: string;
  category: ExpenseCategory | 'Total';
  limit: number;
  spent: number;
  period: 'monthly' | 'yearly';
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  category: string;
}

export interface InvestmentAsset {
  id: string;
  name: string;
  category: 'Crypto' | 'Stocks' | 'Bonds' | 'Real Estate' | 'Cash Equivalents';
  value: number;
  purchasePrice: number;
  quantity: number;
  lastUpdated: string;
}

export interface Liability {
  id: string;
  name: string;
  category: 'Credit Card' | 'Mortgage' | 'Student Loan' | 'Auto Loan' | 'Personal Loan';
  amount: number;
  interestRate: number;
  monthlyPayment: number;
  dueDate: string;
}

export interface Bill {
  id: string;
  name: string;
  amount: number;
  category: ExpenseCategory;
  dueDate: string;
  status: 'paid' | 'unpaid' | 'overdue';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'alert';
  timestamp: string;
  read: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  currency: string;
  monthlySalaryGoal: number;
  monthlySavingGoal: number;
  occupation: string;
  company: string;
}

export interface AppSettings {
  theme: 'light' | 'dark';
  enableNotifications: boolean;
  compactMode: boolean;
  mfaEnabled: boolean;
  mockLoaded: boolean;
}
