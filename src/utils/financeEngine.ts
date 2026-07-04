/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Income, Expense, Budget, SavingsGoal, InvestmentAsset, Liability, Bill } from '../types';

export interface FinancialHealth {
  score: number;
  label: 'Critical' | 'Fair' | 'Good' | 'Strong' | 'Elite';
  color: string; // Tailwind color class for neon highlights
  scoreColor: string; // Text color class
}

export interface SmartInsight {
  id: string;
  type: 'success' | 'warning' | 'info' | 'opportunity';
  title: string;
  message: string;
  metric?: string;
}

export const calculateFinancialHealth = (
  incomes: Income[],
  expenses: Expense[],
  budgets: Budget[],
  savingsGoals: SavingsGoal[],
  assets: InvestmentAsset[],
  liabilities: Liability[]
): FinancialHealth => {
  let score = 50; // Base score

  // 1. Savings Ratio (Max 25 points)
  const totalIncome = incomes.reduce((sum, item) => sum + item.amount, 0);
  const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);
  const savings = totalIncome - totalExpense;
  const savingsRatio = totalIncome > 0 ? (savings / totalIncome) * 100 : 0;

  if (savingsRatio >= 40) score += 25;
  else if (savingsRatio >= 25) score += 18;
  else if (savingsRatio >= 10) score += 10;
  else if (savingsRatio > 0) score += 5;
  else score -= 10; // Negative savings reduces score

  // 2. Debt to Asset Ratio (Max 25 points)
  const totalAssets = assets.reduce((sum, item) => sum + item.value, 0);
  const totalLiabilities = liabilities.reduce((sum, item) => sum + item.amount, 0);
  const debtRatio = totalAssets > 0 ? (totalLiabilities / totalAssets) * 100 : 100;

  if (debtRatio < 15) score += 25;
  else if (debtRatio < 30) score += 20;
  else if (debtRatio < 50) score += 12;
  else if (debtRatio < 80) score += 5;
  else score -= 15; // High leverage

  // 3. Emergency Fund Coverage (Max 20 points)
  const emergencyGoal = savingsGoals.find(g => g.name.toLowerCase().includes('emergency'));
  if (emergencyGoal) {
    const coverage = emergencyGoal.targetAmount > 0 ? (emergencyGoal.currentAmount / emergencyGoal.targetAmount) * 100 : 0;
    if (coverage >= 100) score += 20;
    else if (coverage >= 50) score += 12;
    else score += Math.round((coverage / 100) * 10);
  } else {
    // If no emergency fund is designated, look at liquid cash
    const liquidCash = assets.filter(a => a.category === 'Cash Equivalents').reduce((sum, item) => sum + item.value, 0);
    const avgMonthlyExpense = totalExpense || 4000;
    const monthsCovered = liquidCash / avgMonthlyExpense;
    if (monthsCovered >= 6) score += 20;
    else if (monthsCovered >= 3) score += 12;
    else score += Math.min(10, Math.round(monthsCovered * 3));
  }

  // 4. Budget Discipline (Max 30 points)
  const totalBudget = budgets.find(b => b.category === 'Total')?.limit || 0;
  if (totalBudget > 0) {
    const budgetUtilization = (totalExpense / totalBudget) * 100;
    if (budgetUtilization <= 85 && budgetUtilization >= 50) score += 30; // Healthy zone
    else if (budgetUtilization <= 100) score += 20;
    else if (budgetUtilization <= 110) score += 5;
    else score -= 10; // Over budget
  } else {
    // Pro-rate based on simple spending
    if (totalExpense < totalIncome * 0.7) score += 20;
    else if (totalExpense < totalIncome * 0.9) score += 10;
  }

  // Bound score between 0 and 100
  score = Math.max(0, Math.min(100, score));

  let label: 'Critical' | 'Fair' | 'Good' | 'Strong' | 'Elite' = 'Fair';
  let color = 'from-orange-500 to-amber-400 shadow-orange-500/20';
  let scoreColor = 'text-amber-400';

  if (score >= 90) {
    label = 'Elite';
    color = 'from-emerald-500 to-teal-400 shadow-emerald-500/20';
    scoreColor = 'text-emerald-400';
  } else if (score >= 75) {
    label = 'Strong';
    color = 'from-green-500 to-emerald-400 shadow-green-500/20';
    scoreColor = 'text-green-400';
  } else if (score >= 60) {
    label = 'Good';
    color = 'from-sky-500 to-blue-400 shadow-blue-500/20';
    scoreColor = 'text-sky-400';
  } else if (score >= 40) {
    label = 'Fair';
    color = 'from-amber-500 to-orange-400 shadow-amber-500/20';
    scoreColor = 'text-amber-500';
  } else {
    label = 'Critical';
    color = 'from-red-500 to-rose-400 shadow-red-500/20';
    scoreColor = 'text-rose-500';
  }

  return { score, label, color, scoreColor };
};

export const generateSmartInsights = (
  incomes: Income[],
  expenses: Expense[],
  budgets: Budget[],
  savingsGoals: SavingsGoal[],
  assets: InvestmentAsset[],
  liabilities: Liability[],
  bills: Bill[]
): SmartInsight[] => {
  const insights: SmartInsight[] = [];
  
  const totalIncome = incomes.reduce((sum, item) => sum + item.amount, 0);
  const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);
  const totalAssets = assets.reduce((sum, item) => sum + item.value, 0);
  const totalLiabilities = liabilities.reduce((sum, item) => sum + item.amount, 0);
  
  // Calculate average category expenses
  const categoryExpenses: Record<string, number> = {};
  expenses.forEach(e => {
    categoryExpenses[e.category] = (categoryExpenses[e.category] || 0) + e.amount;
  });

  // Highlight highest spending category
  let maxExpenseCat = '';
  let maxExpenseAmt = 0;
  Object.entries(categoryExpenses).forEach(([cat, amt]) => {
    if (amt > maxExpenseAmt) {
      maxExpenseAmt = amt;
      maxExpenseCat = cat;
    }
  });

  // Prediction model (Simulated Smart Logic)
  const daysInMonth = 30;
  const currentDay = 4; // Simulated July 4th
  const burnRate = currentDay > 0 ? totalExpense / currentDay : totalExpense;
  const predictedSpending = burnRate * daysInMonth;
  const predictedSavings = totalIncome - predictedSpending;

  // 1. Core Cash Flow Insight
  if (totalIncome > totalExpense) {
    const saveRate = ((totalIncome - totalExpense) / totalIncome) * 100;
    insights.push({
      id: 'ins-1',
      type: 'success',
      title: 'Healthy Savings Rate',
      message: `You saved ${saveRate.toFixed(1)}% of your income this cycle. Reallocate the surplus of $${(totalIncome - totalExpense).toLocaleString()} directly to your Lake Como Villa fund.`,
      metric: `+${saveRate.toFixed(0)}% Margin`,
    });
  } else {
    insights.push({
      id: 'ins-1',
      type: 'warning',
      title: 'Negative Cash Flow Alert',
      message: `Your current cycle spending exceeds cash income by $${(totalExpense - totalIncome).toLocaleString()}. Audit discretionary subscriptions immediately.`,
      metric: `-$${(totalExpense - totalIncome).toLocaleString()}`,
    });
  }

  // 2. Volatile Assets Alert
  const cryptoAssetsValue = assets
    .filter(a => a.category === 'Crypto')
    .reduce((sum, item) => sum + item.value, 0);
  const cryptoRatio = totalAssets > 0 ? (cryptoAssetsValue / totalAssets) * 100 : 0;
  if (cryptoRatio > 20) {
    insights.push({
      id: 'ins-2',
      type: 'warning',
      title: 'Crypto Volatility Warning',
      message: `Digital assets constitute ${cryptoRatio.toFixed(1)}% of your balance sheet ($${cryptoAssetsValue.toLocaleString()}). Standard deviations exceed 12% monthly. We suggest locking in yields on 5% of digital gains into Treasury Bills.`,
      metric: `${cryptoRatio.toFixed(0)}% Exposure`,
    });
  }

  // 3. Spending Trends & Category Warning
  if (maxExpenseCat) {
    const catBudget = budgets.find(b => b.category === maxExpenseCat);
    if (catBudget && catBudget.limit > 0) {
      const util = (maxExpenseAmt / catBudget.limit) * 100;
      if (util >= 85) {
        insights.push({
          id: 'ins-3',
          type: 'warning',
          title: `Budget Ceiling: ${maxExpenseCat}`,
          message: `Your discretionary spending in ${maxExpenseCat} has utilized ${util.toFixed(0)}% of the $${catBudget.limit.toLocaleString()} budget. Limit transactions in this sector.`,
          metric: `${util.toFixed(0)}% Used`,
        });
      }
    }
  }

  // 4. Recommendation - Saving Opportunities
  const highInterestDebt = liabilities.filter(l => l.interestRate > 10);
  if (highInterestDebt.length > 0) {
    const totalHighDebt = highInterestDebt.reduce((sum, l) => sum + l.amount, 0);
    insights.push({
      id: 'ins-4',
      type: 'opportunity',
      title: 'Debt Avalanche Recommendation',
      message: `You have $${totalHighDebt.toLocaleString()} in high-interest debt (apr > 10%). Standard arbitrage recommends liquidating Cash Equivalents yielding 5.1% to extinguish debt sucking ${highInterestDebt[0].interestRate}% APY.`,
      metric: `${highInterestDebt[0].interestRate}% APR`,
    });
  } else {
    // Suggest general optimization
    insights.push({
      id: 'ins-4',
      type: 'opportunity',
      title: 'Arbitrage Opportunity',
      message: `US Treasury yields (4-Week) are compounding at 5.25%. Shift excess non-emergency checking reserves to short-term T-bills for risk-free monthly coupons.`,
      metric: '5.25% Yield',
    });
  }

  // 5. Bill Alerts
  const unpaidBills = bills.filter(b => b.status === 'unpaid');
  if (unpaidBills.length > 0) {
    const nearestBill = unpaidBills[0];
    insights.push({
      id: 'ins-5',
      type: 'info',
      title: 'Liquidity Pre-Allocation',
      message: `Upcoming bill: '${nearestBill.name}' ($${nearestBill.amount.toLocaleString()}) is due on ${nearestBill.dueDate}. Verify automatic debit coverage on your cash ledger.`,
      metric: `Due ${nearestBill.dueDate.substring(5)}`,
    });
  }

  // 6. Leverage & Net Worth Health
  const debtToAsset = totalAssets > 0 ? (totalLiabilities / totalAssets) * 100 : 0;
  if (debtToAsset < 20) {
    insights.push({
      id: 'ins-6',
      type: 'success',
      title: 'Elite Balance Sheet Leverage',
      message: `Your debt-to-asset leverage is an ultra-safe ${debtToAsset.toFixed(1)}%. Financial institutions classify your credit risk profile as Tier-1 (AA+ Sovereign equivalent).`,
      metric: `${debtToAsset.toFixed(1)}% Debt/Asset`,
    });
  }

  return insights;
};

export const getFinancialTips = (): string[] => {
  return [
    'The 50/30/20 Rule: Allocate 50% of income to Needs, 30% to Wants, and 20% to Savings & Debt Paydown.',
    'Max out tax-advantaged accounts first: 401(k), Roth IRA, and HSA offer high compound growth arbitrage.',
    'Always lock-in profits from speculative crypto assets and rebalance them into diversified equity index funds.',
    'Track your personal burn rate. A lower fixed burn rate gives you the financial leverage to take higher career risks.',
    'Audit recurring SaaS subscriptions quarterly. We find users typically waste $150/mo on unutilized digital services.',
    'To accelerate net worth, focus first on expanding your top-line revenue (freelancing, business) rather than aggressive penny-pinching.',
  ];
};
