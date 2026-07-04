/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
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
} from '../types';

export const DEFAULT_PROFILE: UserProfile = {
  name: 'Alex Mercer',
  email: 'alex.mercer@apex-wealth.io',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
  currency: 'USD',
  monthlySalaryGoal: 12000,
  monthlySavingGoal: 4000,
  occupation: 'Lead Systems Architect',
  company: 'Stripe, Inc.',
};

export const DEFAULT_SETTINGS: AppSettings = {
  theme: 'dark',
  enableNotifications: true,
  compactMode: false,
  mfaEnabled: true,
  mockLoaded: true,
};

export const SEEDED_INCOMES: Income[] = [
  { id: 'inc-1', amount: 9500, category: 'Salary', date: '2026-07-01', description: 'Monthly Base Compensation', reference: 'STRIPE-PAYROLL' },
  { id: 'inc-2', amount: 1800, category: 'Freelancing', date: '2026-06-28', description: 'Smart Contract Audit - Solidity Core', reference: 'ETH-FOUNDATION' },
  { id: 'inc-3', amount: 350, category: 'Interest', date: '2026-06-25', description: 'USDT Lending Yield', reference: 'AAVE-PROTOCOL' },
  { id: 'inc-4', amount: 1500, category: 'Rental Income', date: '2026-06-15', description: 'Studio Condo Unit A1', reference: 'TENANT-LEASE' },
  { id: 'inc-5', amount: 2400, category: 'Business', date: '2026-06-10', description: 'Micro-SaaS Subscriptions', reference: 'STRIPE-CONNECT' },
  { id: 'inc-6', amount: 500, category: 'Other Income', date: '2026-06-05', description: 'AdSense & Referral Payouts', reference: 'GOOGLE-ADS' },
];

export const SEEDED_EXPENSES: Expense[] = [
  { id: 'exp-1', amount: 140, category: 'Food', date: '2026-07-03', description: 'Premium Omakase Dinner', merchant: 'Mizu Sushi' },
  { id: 'exp-2', amount: 1850, category: 'Bills', date: '2026-07-01', description: 'Luxury Loft Rental Payment', merchant: 'Avalon Living' },
  { id: 'exp-3', amount: 340, category: 'Shopping', date: '2026-06-29', description: 'Mechanical Keyboard Kit', merchant: 'Keychron' },
  { id: 'exp-4', amount: 120, category: 'Entertainment', date: '2026-06-28', description: 'F1 TV Pro Yearly Subscription', merchant: 'Formula One' },
  { id: 'exp-5', amount: 65, category: 'Travel', date: '2026-06-27', description: 'Executive Class Ride', merchant: 'Uber Black' },
  { id: 'exp-6', amount: 250, category: 'Medical', date: '2026-06-25', description: 'Dental Cleaning & Treatment', merchant: 'Apex Dental' },
  { id: 'exp-7', amount: 80, category: 'Fuel', date: '2026-06-24', description: 'Premium Unleaded Fuel', merchant: 'Chevron' },
  { id: 'exp-8', amount: 3000, category: 'Investment', date: '2026-06-23', description: 'Dollar Cost Average (DCA) Index Buy', merchant: 'Vanguard VOO' },
  { id: 'exp-9', amount: 450, category: 'Education', date: '2026-06-20', description: 'Zero-Knowledge Cryptography Masterclass', merchant: 'Decentralized Co' },
  { id: 'exp-10', amount: 95, category: 'Others', date: '2026-06-18', description: 'Premium Dry Cleaning', merchant: 'GreenCare Cleaners' },
  { id: 'exp-11', amount: 55, category: 'Food', date: '2026-06-15', description: 'Whole Foods Groceries', merchant: 'Whole Foods' },
  { id: 'exp-12', amount: 180, category: 'Bills', date: '2026-06-12', description: 'Fiber Optic Enterprise Internet', merchant: 'Starlink' },
  { id: 'exp-13', amount: 290, category: 'Shopping', date: '2026-06-08', description: 'Minimalist Merino Wool Sweater', merchant: 'Outlier' },
  { id: 'exp-14', amount: 1500, category: 'Investment', date: '2026-06-05', description: 'DCA Ethereum Purchase', merchant: 'Coinbase' },
];

export const SEEDED_BUDGETS: Budget[] = [
  { id: 'bud-1', category: 'Total', limit: 8000, spent: 4800, period: 'monthly' },
  { id: 'bud-2', category: 'Food', limit: 800, spent: 620, period: 'monthly' },
  { id: 'bud-3', category: 'Travel', limit: 600, spent: 180, period: 'monthly' },
  { id: 'bud-4', category: 'Medical', limit: 400, spent: 250, period: 'monthly' },
  { id: 'bud-5', category: 'Shopping', limit: 1000, spent: 880, period: 'monthly' },
  { id: 'bud-6', category: 'Entertainment', limit: 500, spent: 420, period: 'monthly' },
  { id: 'bud-7', category: 'Education', limit: 1200, spent: 450, period: 'monthly' },
  { id: 'bud-8', category: 'Bills', limit: 2500, spent: 2030, period: 'monthly' },
  { id: 'bud-9', category: 'Fuel', limit: 300, spent: 150, period: 'monthly' },
  { id: 'bud-10', category: 'Investment', limit: 5000, spent: 4500, period: 'monthly' },
  { id: 'bud-11', category: 'Others', limit: 400, spent: 120, period: 'monthly' },
];

export const SEEDED_SAVINGS_GOALS: SavingsGoal[] = [
  { id: 'sav-1', name: 'Porsche 911 GT3 RS Fund', targetAmount: 220000, currentAmount: 145000, deadline: '2027-12-31', category: 'Vehicle' },
  { id: 'sav-2', name: 'Emergency Reserve (12 months)', targetAmount: 80000, currentAmount: 80000, deadline: '2026-06-30', category: 'Reserve' },
  { id: 'sav-3', name: 'Villa Overlooking Lake Como', targetAmount: 750000, currentAmount: 280000, deadline: '2030-06-01', category: 'Real Estate' },
  { id: 'sav-4', name: 'Tokyo Gourmet Expedition', targetAmount: 15000, currentAmount: 12400, deadline: '2026-10-15', category: 'Travel' },
];

export const SEEDED_ASSETS: InvestmentAsset[] = [
  { id: 'ast-1', name: 'Vanguard S&P 500 ETF (VOO)', category: 'Stocks', value: 245000, purchasePrice: 185000, quantity: 450, lastUpdated: '2026-07-03' },
  { id: 'ast-2', name: 'Ethereum (ETH)', category: 'Crypto', value: 84300, purchasePrice: 52000, quantity: 24.5, lastUpdated: '2026-07-03' },
  { id: 'ast-3', name: 'Bitcoin (BTC)', category: 'Crypto', value: 135400, purchasePrice: 85000, quantity: 2.1, lastUpdated: '2026-07-03' },
  { id: 'ast-4', name: 'Lake Como Land Equity', category: 'Real Estate', value: 280000, purchasePrice: 280000, quantity: 1, lastUpdated: '2026-05-15' },
  { id: 'ast-5', name: 'High-Yield Cash Savings Account', category: 'Cash Equivalents', value: 145000, purchasePrice: 145000, quantity: 1, lastUpdated: '2026-07-01' },
  { id: 'ast-6', name: 'Treasury Bills (4-Week)', category: 'Bonds', value: 50000, purchasePrice: 49450, quantity: 50, lastUpdated: '2026-06-20' },
];

export const SEEDED_LIABILITIES: Liability[] = [
  { id: 'lia-1', name: 'Stripe Stock Options Loan', category: 'Personal Loan', amount: 45000, interestRate: 4.5, monthlyPayment: 1200, dueDate: '2026-07-15' },
  { id: 'lia-2', name: 'Chase Sapphire Reserve Balance', category: 'Credit Card', amount: 8450, interestRate: 18.2, monthlyPayment: 500, dueDate: '2026-07-20' },
  { id: 'lia-3', name: 'San Francisco Loft Mortgage', category: 'Mortgage', amount: 620000, interestRate: 3.8, monthlyPayment: 3200, dueDate: '2026-08-01' },
];

export const SEEDED_BILLS: Bill[] = [
  { id: 'bil-1', name: 'Loft Rental & Association Due', amount: 1850, category: 'Bills', dueDate: '2026-07-01', status: 'paid' },
  { id: 'bil-2', name: 'AWS Production Cloud Nodes', amount: 420, category: 'Bills', dueDate: '2026-07-10', status: 'unpaid' },
  { id: 'bil-3', name: 'Equinox All-Access Health Club', amount: 260, category: 'Bills', dueDate: '2026-07-14', status: 'unpaid' },
  { id: 'bil-4', name: 'Starlink Business Satellite Terminal', amount: 180, category: 'Bills', dueDate: '2026-07-12', status: 'unpaid' },
  { id: 'bil-5', name: 'Car Insurance Auto-Debit', amount: 110, category: 'Bills', dueDate: '2026-07-05', status: 'unpaid' },
];

export const SEEDED_NOTIFICATIONS: Notification[] = [
  {
    id: 'not-1',
    title: 'Budget Alert: Shopping',
    message: 'You have utilized 88% of your monthly Shopping budget limit ($1,000). Remaining buffer: $120.',
    type: 'warning',
    timestamp: '2026-07-03T18:45:00Z',
    read: false,
  },
  {
    id: 'not-2',
    title: 'Emergency Savings Milestone',
    message: 'Congratulations! Your Emergency Reserve (12 months) has achieved 100% of its target ($80,000).',
    type: 'success',
    timestamp: '2026-07-01T09:00:00Z',
    read: false,
  },
  {
    id: 'not-3',
    title: 'Upcoming Bill Due Reminder',
    message: 'Your Starlink Business ($180) and AWS Nodes ($420) bills are due in the next 7 days.',
    type: 'info',
    timestamp: '2026-07-03T08:00:00Z',
    read: true,
  },
  {
    id: 'not-4',
    title: 'Stock Market Surge',
    message: 'Your S&P 500 holdings (VOO) hit an all-time high, boosting your total net worth by 3.4% today.',
    type: 'success',
    timestamp: '2026-07-02T16:15:00Z',
    read: true,
  },
];

// Helper functions to manage localStorage
export const getLocalStorage = <T>(key: string, defaultValue: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.warn(`Error reading localStorage key "${key}":`, error);
    return defaultValue;
  }
};

export const setLocalStorage = <T>(key: string, value: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error setting localStorage key "${key}":`, error);
  }
};

export const initializeStorage = (forceReset = false) => {
  const needsInit = !localStorage.getItem('apex_profile') || forceReset;

  if (needsInit) {
    localStorage.setItem('apex_profile', JSON.stringify(DEFAULT_PROFILE));
    localStorage.setItem('apex_settings', JSON.stringify(DEFAULT_SETTINGS));
    localStorage.setItem('apex_incomes', JSON.stringify(SEEDED_INCOMES));
    localStorage.setItem('apex_expenses', JSON.stringify(SEEDED_EXPENSES));
    localStorage.setItem('apex_budgets', JSON.stringify(SEEDED_BUDGETS));
    localStorage.setItem('apex_savings_goals', JSON.stringify(SEEDED_SAVINGS_GOALS));
    localStorage.setItem('apex_assets', JSON.stringify(SEEDED_ASSETS));
    localStorage.setItem('apex_liabilities', JSON.stringify(SEEDED_LIABILITIES));
    localStorage.setItem('apex_bills', JSON.stringify(SEEDED_BILLS));
    localStorage.setItem('apex_notifications', JSON.stringify(SEEDED_NOTIFICATIONS));
  }
};
