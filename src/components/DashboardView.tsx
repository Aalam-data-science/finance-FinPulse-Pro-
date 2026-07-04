/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Briefcase,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownLeft,
  Target,
  Percent,
  Compass,
  Zap,
  Activity,
  Check,
  Play,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';
import { Income, Expense, Budget, SavingsGoal, InvestmentAsset, Liability, Bill, UserProfile } from '../types';
import { calculateFinancialHealth, generateSmartInsights } from '../utils/financeEngine';

interface DashboardViewProps {
  incomes: Income[];
  expenses: Expense[];
  budgets: Budget[];
  savingsGoals: SavingsGoal[];
  assets: InvestmentAsset[];
  liabilities: Liability[];
  bills: Bill[];
  profile: UserProfile;
  setActivePage: (page: string) => void;
  onPayBill: (id: string) => void;
}

export default function DashboardView({
  incomes,
  expenses,
  budgets,
  savingsGoals,
  assets,
  liabilities,
  bills,
  profile,
  setActivePage,
  onPayBill,
}: DashboardViewProps) {
  // 1. Calculations
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: profile.currency || 'USD',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const totalIncomes = incomes.reduce((sum, item) => sum + item.amount, 0);
  const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);
  const netSavings = totalIncomes - totalExpenses;
  const cashFlow = totalIncomes - totalExpenses;

  const totalAssets = assets.reduce((sum, item) => sum + item.value, 0);
  const totalLiabilities = liabilities.reduce((sum, item) => sum + item.amount, 0);
  const netWorth = totalAssets - totalLiabilities;

  const totalInvestments = assets
    .filter(a => ['Stocks', 'Crypto', 'Bonds', 'Real Estate'].includes(a.category))
    .reduce((sum, item) => sum + item.value, 0);

  // Budget progress
  const totalBudget = budgets.find(b => b.category === 'Total')?.limit || 8000;
  const budgetUtilization = totalBudget > 0 ? (totalExpenses / totalBudget) * 100 : 0;

  // Savings Goal combined progress
  const totalGoalTarget = savingsGoals.reduce((sum, item) => sum + item.targetAmount, 0);
  const totalGoalSaved = savingsGoals.reduce((sum, item) => sum + item.currentAmount, 0);
  const goalProgress = totalGoalTarget > 0 ? (totalGoalSaved / totalGoalTarget) * 100 : 0;

  // Liquid Balance (Cash & Cash Equivalents)
  const liquidCash = assets
    .filter(a => a.category === 'Cash Equivalents')
    .reduce((sum, item) => sum + item.value, 0);

  // Financial Health Score
  const health = calculateFinancialHealth(incomes, expenses, budgets, savingsGoals, assets, liabilities);

  // Insights
  const insights = generateSmartInsights(incomes, expenses, budgets, savingsGoals, assets, liabilities, bills).slice(0, 3);

  // Combine & Sort recent transactions (last 5)
  const sortedTransactions = [
    ...incomes.map(i => ({ ...i, type: 'income' as const })),
    ...expenses.map(e => ({ ...e, type: 'expense' as const })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5);

  // Upcoming Bills (limit 3)
  const upcomingBills = bills.filter(b => b.status === 'unpaid').slice(0, 3);

  return (
    <div className="space-y-6">
      {/* 1. TOP STATS GRID (BENTO CARD STYLE) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Liquid Capital */}
        <div className="relative group bg-zinc-900/60 border border-zinc-900 rounded-2xl p-5 hover:border-zinc-800 transition-all flex flex-col justify-between overflow-hidden shadow-lg shadow-black/40">
          <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-all duration-300" />
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono tracking-wider font-semibold text-zinc-500 uppercase">
              Total Balance
            </span>
            <div className="p-1.5 rounded-lg bg-zinc-850 border border-zinc-800 text-indigo-400">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold font-sans tracking-tight text-zinc-100">
              {formatCurrency(liquidCash)}
            </h3>
            <p className="text-[10px] text-zinc-500 font-sans mt-1">
              Liquid Cash & Reserves Available
            </p>
          </div>
        </div>

        {/* Monthly Inflow */}
        <div className="relative group bg-zinc-900/60 border border-zinc-900 rounded-2xl p-5 hover:border-zinc-800 transition-all flex flex-col justify-between overflow-hidden shadow-lg shadow-black/40">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-all duration-300" />
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono tracking-wider font-semibold text-zinc-500 uppercase">
              Monthly Income
            </span>
            <div className="p-1.5 rounded-lg bg-zinc-850 border border-zinc-800 text-emerald-400">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold font-sans tracking-tight text-zinc-100">
              {formatCurrency(totalIncomes)}
            </h3>
            <p className="text-[10px] text-emerald-400 font-mono mt-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              <span>Target: {formatCurrency(profile.monthlySalaryGoal)}</span>
            </p>
          </div>
        </div>

        {/* Monthly Outflow */}
        <div className="relative group bg-zinc-900/60 border border-zinc-900 rounded-2xl p-5 hover:border-zinc-800 transition-all flex flex-col justify-between overflow-hidden shadow-lg shadow-black/40">
          <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/5 rounded-full blur-2xl group-hover:bg-rose-500/10 transition-all duration-300" />
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono tracking-wider font-semibold text-zinc-500 uppercase">
              Monthly Expense
            </span>
            <div className="p-1.5 rounded-lg bg-zinc-850 border border-zinc-800 text-rose-400">
              <ArrowDownLeft className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold font-sans tracking-tight text-zinc-100">
              {formatCurrency(totalExpenses)}
            </h3>
            <p className="text-[10px] text-zinc-500 font-sans mt-1">
              {expenses.length} Transactions logged
            </p>
          </div>
        </div>

        {/* Financial Health Core */}
        <div className="relative group bg-zinc-900/60 border border-zinc-900 rounded-2xl p-5 hover:border-zinc-800 transition-all flex flex-col justify-between overflow-hidden shadow-lg shadow-black/40 row-span-1">
          <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/5 rounded-full blur-2xl group-hover:bg-teal-500/10 transition-all duration-300" />
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono tracking-wider font-semibold text-zinc-500 uppercase">
              Health Index
            </span>
            <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded bg-zinc-800 border border-zinc-700 ${health.scoreColor}`}>
              {health.label}
            </span>
          </div>
          <div className="mt-4 flex items-center justify-between gap-2">
            <div>
              <h3 className={`text-2xl font-bold font-sans tracking-tight ${health.scoreColor}`}>
                {health.score}/100
              </h3>
              <p className="text-[10px] text-zinc-500 font-sans mt-1">
                Dynamic balance sheet health
              </p>
            </div>
            {/* SVG Mini Radial progress */}
            <div className="w-10 h-10 relative shrink-0">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="20" cy="20" r="16" className="stroke-zinc-800" strokeWidth="3" fill="transparent" />
                <circle
                  cx="20"
                  cy="20"
                  r="16"
                  className={health.score >= 90 ? "stroke-emerald-400" : health.score >= 75 ? "stroke-green-400" : health.score >= 60 ? "stroke-sky-400" : "stroke-amber-400"}
                  strokeWidth="3"
                  fill="transparent"
                  strokeDasharray={`${2 * Math.PI * 16}`}
                  strokeDashoffset={`${2 * Math.PI * 16 * (1 - health.score / 100)}`}
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* 2. ADVANCED KPI METRICS (6 WIDGETS EXPANDED) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        {/* Net Worth */}
        <div className="bg-zinc-950/40 border border-zinc-900 rounded-xl p-4 flex flex-col justify-between">
          <span className="text-[10px] font-mono text-zinc-500 uppercase">Net Worth</span>
          <div className="mt-2">
            <span className="text-lg font-bold text-zinc-200 block">{formatCurrency(netWorth)}</span>
            <span className="text-[9px] text-emerald-400 font-mono font-semibold">Consolidated</span>
          </div>
        </div>

        {/* Total Assets */}
        <div className="bg-zinc-950/40 border border-zinc-900 rounded-xl p-4 flex flex-col justify-between">
          <span className="text-[10px] font-mono text-zinc-500 uppercase">Total Assets</span>
          <div className="mt-2">
            <span className="text-lg font-bold text-zinc-200 block">{formatCurrency(totalAssets)}</span>
            <span className="text-[9px] text-zinc-500 font-mono">Real Estate & Stocks</span>
          </div>
        </div>

        {/* Total Liabilities */}
        <div className="bg-zinc-950/40 border border-zinc-900 rounded-xl p-4 flex flex-col justify-between">
          <span className="text-[10px] font-mono text-zinc-500 uppercase">Total Debt</span>
          <div className="mt-2">
            <span className="text-lg font-bold text-zinc-200 block">{formatCurrency(totalLiabilities)}</span>
            <span className="text-[9px] text-rose-400 font-mono font-semibold">
              {((totalLiabilities / totalAssets) * 100).toFixed(0)}% Debt/Asset
            </span>
          </div>
        </div>

        {/* Investment Portfolio */}
        <div className="bg-zinc-950/40 border border-zinc-900 rounded-xl p-4 flex flex-col justify-between">
          <span className="text-[10px] font-mono text-zinc-500 uppercase">Investments</span>
          <div className="mt-2">
            <span className="text-lg font-bold text-zinc-200 block">{formatCurrency(totalInvestments)}</span>
            <span className="text-[9px] text-zinc-500 font-mono">DCA Equities & Crypto</span>
          </div>
        </div>

        {/* Budget Threshold */}
        <div className="bg-zinc-950/40 border border-zinc-900 rounded-xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-zinc-500 uppercase">Budgets Limit</span>
            <span className="text-[9px] font-mono font-semibold text-zinc-400">{budgetUtilization.toFixed(0)}%</span>
          </div>
          <div className="mt-2">
            <span className="text-lg font-bold text-zinc-200 block">{formatCurrency(totalBudget)}</span>
            <div className="w-full bg-zinc-800 h-1 rounded-full mt-1.5 overflow-hidden">
              <div
                className={`h-full rounded-full ${budgetUtilization > 100 ? 'bg-rose-500' : 'bg-indigo-500'}`}
                style={{ width: `${Math.min(100, budgetUtilization)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Goals Progress */}
        <div className="bg-zinc-950/40 border border-zinc-900 rounded-xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-zinc-500 uppercase">Savings Goal</span>
            <span className="text-[9px] font-mono font-semibold text-zinc-400">{goalProgress.toFixed(0)}%</span>
          </div>
          <div className="mt-2">
            <span className="text-lg font-bold text-zinc-200 block">{formatCurrency(totalGoalSaved)}</span>
            <div className="w-full bg-zinc-800 h-1 rounded-full mt-1.5 overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full"
                style={{ width: `${Math.min(100, goalProgress)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 3. MIDDLE SECTION: INTELLIGENT AI INSIGHTS & UPCOMING BILLS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Smart AI style Advice and insights */}
        <div className="lg:col-span-7 bg-zinc-900/30 border border-zinc-900 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-zinc-900/60 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold font-sans text-zinc-300">
                  Intelligent System Insights (AI-Style Engine)
                </span>
              </div>
              <span className="text-[9px] font-mono text-zinc-500">REAL-TIME</span>
            </div>

            <div className="space-y-3.5">
              {insights.map((insight) => (
                <div
                  key={insight.id}
                  className="p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-900 flex items-start gap-3.5 group hover:border-zinc-800 transition-all"
                >
                  <div className="shrink-0 mt-0.5">
                    {insight.type === 'success' && <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)] animate-pulse" />}
                    {insight.type === 'warning' && <div className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.5)] animate-pulse" />}
                    {insight.type === 'opportunity' && <div className="w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.5)] animate-pulse" />}
                    {insight.type === 'info' && <div className="w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.5)] animate-pulse" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-zinc-200 block truncate font-sans">
                        {insight.title}
                      </span>
                      {insight.metric && (
                        <span className="text-[9px] font-mono font-bold text-zinc-400 shrink-0 bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded">
                          {insight.metric}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed font-sans">
                      {insight.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button
            onClick={() => setActivePage('analytics')}
            className="flex items-center justify-center gap-1.5 text-[10px] text-indigo-400 hover:text-indigo-300 font-mono font-bold uppercase mt-4 text-left self-start group transition-all"
          >
            <span>Run Advanced Financial Scenarios</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Upcoming bills / liabilities payments */}
        <div className="lg:col-span-5 bg-zinc-900/30 border border-zinc-900 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-zinc-900/60 pb-3 mb-4">
              <span className="text-xs font-bold font-sans text-zinc-300">
                Upcoming Demands & Liabilities
              </span>
              <span className="text-[9px] font-mono text-zinc-500">AUTO-DEBITS DUE</span>
            </div>

            {upcomingBills.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center bg-zinc-950/40 rounded-xl border border-zinc-900 p-4">
                <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-2">
                  <Check className="w-4 h-4" />
                </div>
                <span className="text-xs text-zinc-300 font-semibold">Ledger Extinguished</span>
                <span className="text-[10px] text-zinc-500 mt-1">All upcoming liabilities are paid.</span>
              </div>
            ) : (
              <div className="space-y-2.5">
                {upcomingBills.map((bill) => (
                  <div
                    key={bill.id}
                    className="p-3 rounded-xl bg-zinc-950/60 border border-zinc-900 flex items-center justify-between gap-3 group hover:border-zinc-800 transition-all"
                  >
                    <div>
                      <span className="block text-xs font-semibold text-zinc-200">
                        {bill.name}
                      </span>
                      <span className="block text-[10px] text-zinc-500 font-mono mt-0.5">
                        Due: {bill.dueDate} • {bill.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-bold text-zinc-100 font-mono">
                        {formatCurrency(bill.amount)}
                      </span>
                      <button
                        onClick={() => onPayBill(bill.id)}
                        className="px-2.5 py-1 text-[10px] font-bold text-indigo-400 hover:text-white bg-indigo-500/10 hover:bg-indigo-600 rounded-lg border border-indigo-500/20 transition-all cursor-pointer"
                      >
                        Settle
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <button
            onClick={() => setActivePage('calendar')}
            className="flex items-center justify-center gap-1.5 text-[10px] text-indigo-400 hover:text-indigo-300 font-mono font-bold uppercase mt-4 text-left self-start group transition-all"
          >
            <span>View Complete Cashflow Timeline</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* 4. RECENT TRANSACTIONS LOG & QUICK ACTIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Recent Transactions Table */}
        <div className="lg:col-span-8 bg-zinc-900/30 border border-zinc-900 rounded-2xl p-5">
          <div className="flex items-center justify-between border-b border-zinc-900/60 pb-3 mb-4">
            <span className="text-xs font-bold font-sans text-zinc-300">
              Recent Sovereign Ledger Activity
            </span>
            <span className="text-[9px] font-mono text-zinc-500">LATEST 5 ENTRIES</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-900/80 text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                  <th className="pb-2.5 font-medium">Description</th>
                  <th className="pb-2.5 font-medium">Category</th>
                  <th className="pb-2.5 font-medium">Date</th>
                  <th className="pb-2.5 font-medium text-right">Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900/40">
                {sortedTransactions.map((tx) => (
                  <tr key={tx.id} className="text-xs text-zinc-300 group hover:bg-zinc-900/10 transition-colors">
                    <td className="py-3 pr-4 font-sans font-medium text-zinc-200">
                      <div className="flex flex-col">
                        <span>{tx.description}</span>
                        <span className="text-[10px] text-zinc-500 font-mono mt-0.5">
                          {tx.type === 'income' ? (tx as any).reference : (tx as any).merchant}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 pr-4 font-mono">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-semibold tracking-wide border ${
                        tx.type === 'income'
                          ? 'bg-emerald-500/5 text-emerald-400 border-emerald-500/10'
                          : 'bg-rose-500/5 text-rose-400 border-rose-500/10'
                      }`}>
                        {tx.category}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-[11px] font-mono text-zinc-500">
                      {tx.date}
                    </td>
                    <td className="py-3 text-right font-semibold font-mono">
                      <span className={tx.type === 'income' ? 'text-emerald-400' : 'text-zinc-200'}>
                        {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mini quick action center */}
        <div className="lg:col-span-4 bg-zinc-900/30 border border-zinc-900 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-zinc-900/60 pb-3 mb-4">
              <span className="text-xs font-bold font-sans text-zinc-300">
                Operational Shortcuts
              </span>
              <span className="text-[9px] font-mono text-zinc-500">HOT LINKS</span>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <button
                onClick={() => setActivePage('income')}
                className="p-3 rounded-xl bg-zinc-950/60 border border-zinc-900 hover:border-emerald-500/20 text-left hover:bg-emerald-500/5 transition-all flex items-center justify-between cursor-pointer"
              >
                <div>
                  <span className="block text-xs font-bold text-zinc-200">Record Income Inflow</span>
                  <span className="block text-[10px] text-zinc-500 font-sans mt-0.5">Salary, contracts, yielded interest.</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-emerald-400" />
              </button>

              <button
                onClick={() => setActivePage('expenses')}
                className="p-3 rounded-xl bg-zinc-950/60 border border-zinc-900 hover:border-rose-500/20 text-left hover:bg-rose-500/5 transition-all flex items-center justify-between cursor-pointer"
              >
                <div>
                  <span className="block text-xs font-bold text-zinc-200">Record Expense Outflow</span>
                  <span className="block text-[10px] text-zinc-500 font-sans mt-0.5">Purchases, auto-debits, bill receipts.</span>
                </div>
                <ArrowDownLeft className="w-4 h-4 text-rose-400" />
              </button>

              <button
                onClick={() => setActivePage('budgets')}
                className="p-3 rounded-xl bg-zinc-950/60 border border-zinc-900 hover:border-indigo-500/20 text-left hover:bg-indigo-500/5 transition-all flex items-center justify-between cursor-pointer"
              >
                <div>
                  <span className="block text-xs font-bold text-zinc-200">Audit Budgets & Limits</span>
                  <span className="block text-[10px] text-zinc-500 font-sans mt-0.5">Check category thresholds & warnings.</span>
                </div>
                <Activity className="w-4 h-4 text-indigo-400" />
              </button>
            </div>
          </div>

          <div className="mt-5 p-3.5 bg-zinc-950/80 rounded-xl border border-zinc-900 flex items-center gap-3">
            <div className="p-1.5 bg-zinc-900 rounded-lg text-indigo-400">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-[10px] font-bold font-mono tracking-wider text-zinc-400 uppercase">
                Consolidated Security
              </span>
              <span className="block text-[9px] text-zinc-500 font-sans leading-relaxed">
                Telemetry securely isolated within Client Sandbox. Encryption active.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
