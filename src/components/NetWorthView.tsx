/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Activity, ShieldCheck, Landmark, Receipt, Sparkles, Scale } from 'lucide-react';
import { Income, Expense, InvestmentAsset, Liability, UserProfile } from '../types';

interface NetWorthViewProps {
  incomes: Income[];
  expenses: Expense[];
  assets: InvestmentAsset[];
  liabilities: Liability[];
  profile: UserProfile;
}

export default function NetWorthView({
  incomes,
  expenses,
  assets,
  liabilities,
  profile,
}: NetWorthViewProps) {
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: profile.currency || 'USD',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const totalIncomes = incomes.reduce((sum, item) => sum + item.amount, 0);
  const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);
  const cashFlow = totalIncomes - totalExpenses;
  const savingsRatio = totalIncomes > 0 ? (cashFlow / totalIncomes) * 100 : 0;

  const totalAssets = assets.reduce((sum, item) => sum + item.value, 0);
  const totalLiabilities = liabilities.reduce((sum, item) => sum + item.amount, 0);
  const netWorth = totalAssets - totalLiabilities;
  const debtToAsset = totalAssets > 0 ? (totalLiabilities / totalAssets) * 100 : 0;

  // Categorize assets
  const liquidCash = assets.filter(a => a.category === 'Cash Equivalents').reduce((sum, item) => sum + item.value, 0);
  const stocks = assets.filter(a => a.category === 'Stocks').reduce((sum, item) => sum + item.value, 0);
  const crypto = assets.filter(a => a.category === 'Crypto').reduce((sum, item) => sum + item.value, 0);
  const realEstate = assets.filter(a => a.category === 'Real Estate').reduce((sum, item) => sum + item.value, 0);
  const bonds = assets.filter(a => a.category === 'Bonds').reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="space-y-6">
      {/* 1. THREE COLUMN RATIOS HUD */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="p-5 bg-zinc-900/40 border border-zinc-900 rounded-2xl">
          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">Consolidated Net Worth</span>
          <span className="text-xl font-bold font-sans text-zinc-100 mt-2 block">{formatCurrency(netWorth)}</span>
          <span className="text-[9px] text-zinc-400 font-mono mt-1.5 block">Assets minus outstanding debt liabilities.</span>
        </div>

        <div className="p-5 bg-zinc-900/40 border border-zinc-900 rounded-2xl">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Savings Margin</span>
            <span className="text-[10px] font-bold font-mono text-emerald-400">{savingsRatio.toFixed(1)}% Ratio</span>
          </div>
          <span className="text-xl font-bold font-sans text-zinc-100 mt-2 block">{formatCurrency(cashFlow)}</span>
          <div className="w-full bg-zinc-950 h-1.5 rounded-full mt-2.5 overflow-hidden border border-zinc-900">
            <div className="h-full bg-emerald-500" style={{ width: `${Math.min(100, Math.max(0, savingsRatio))}%` }} />
          </div>
        </div>

        <div className="p-5 bg-zinc-900/40 border border-zinc-900 rounded-2xl">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Sovereign Debt Ratio</span>
            <span className="text-[10px] font-bold font-mono text-rose-400">{debtToAsset.toFixed(1)}% Ratio</span>
          </div>
          <span className="text-xl font-bold font-sans text-zinc-100 mt-2 block">{formatCurrency(totalLiabilities)}</span>
          <div className="w-full bg-zinc-950 h-1.5 rounded-full mt-2.5 overflow-hidden border border-zinc-900">
            <div className="h-full bg-rose-500" style={{ width: `${Math.min(100, debtToAsset)}%` }} />
          </div>
        </div>
      </div>

      {/* 2. CONSOLIDATED LEDGER SHEETS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Assets Sheet breakdown */}
        <div className="bg-zinc-900/30 border border-zinc-900 rounded-2xl p-5">
          <div className="flex items-center gap-2 border-b border-zinc-900/60 pb-3 mb-4">
            <Landmark className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold font-sans text-zinc-300">Consolidated Asset Audit Sheet</span>
          </div>

          <div className="space-y-3.5">
            <div className="flex justify-between items-center text-xs p-2.5 rounded bg-zinc-950/40 border border-zinc-900">
              <span className="text-zinc-400">Liquid Cash Equivalents</span>
              <span className="font-semibold text-zinc-200 font-mono">{formatCurrency(liquidCash)}</span>
            </div>
            <div className="flex justify-between items-center text-xs p-2.5 rounded bg-zinc-950/40 border border-zinc-900">
              <span className="text-zinc-400">Diversified Equities & Indexes (VOO)</span>
              <span className="font-semibold text-zinc-200 font-mono">{formatCurrency(stocks)}</span>
            </div>
            <div className="flex justify-between items-center text-xs p-2.5 rounded bg-zinc-950/40 border border-zinc-900">
              <span className="text-zinc-400">Cryptocurrency Commodities (BTC, ETH)</span>
              <span className="font-semibold text-zinc-200 font-mono">{formatCurrency(crypto)}</span>
            </div>
            <div className="flex justify-between items-center text-xs p-2.5 rounded bg-zinc-950/40 border border-zinc-900">
              <span className="text-zinc-400">Physical Real Estate Holdings & Land Equity</span>
              <span className="font-semibold text-zinc-200 font-mono">{formatCurrency(realEstate)}</span>
            </div>
            <div className="flex justify-between items-center text-xs p-2.5 rounded bg-zinc-950/40 border border-zinc-900">
              <span className="text-zinc-400">Fixed Income Bonds & T-Bills</span>
              <span className="font-semibold text-zinc-200 font-mono">{formatCurrency(bonds)}</span>
            </div>

            <div className="border-t border-zinc-900/60 pt-3 flex justify-between items-center font-bold text-xs">
              <span className="text-zinc-300">Total Asset Portfolio Valuation</span>
              <span className="text-emerald-400 font-mono">{formatCurrency(totalAssets)}</span>
            </div>
          </div>
        </div>

        {/* Liabilities Sheet breakdown */}
        <div className="bg-zinc-900/30 border border-zinc-900 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 border-b border-zinc-900/60 pb-3 mb-4">
              <Receipt className="w-4 h-4 text-rose-400" />
              <span className="text-xs font-bold font-sans text-zinc-300">Outstanding Demands & Liabilities</span>
            </div>

            <div className="space-y-3.5">
              {liabilities.length === 0 ? (
                <div className="text-center py-12">
                  <ShieldCheck className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                  <span className="text-xs text-zinc-400 font-semibold block">Balance Sheet Unleveraged</span>
                  <span className="text-[10px] text-zinc-500 mt-1 block">You have zero logged liabilities. Elite leverage.</span>
                </div>
              ) : (
                liabilities.map((l) => (
                  <div key={l.id} className="flex justify-between items-center text-xs p-2.5 rounded bg-zinc-950/40 border border-zinc-900">
                    <div>
                      <span className="text-zinc-400 block font-semibold">{l.name}</span>
                      <span className="text-[9px] text-zinc-500 font-mono block mt-0.5">{l.category} • {l.interestRate}% APR</span>
                    </div>
                    <span className="font-semibold text-zinc-200 font-mono">{formatCurrency(l.amount)}</span>
                  </div>
                ))
              )}
            </div>
          </div>

          {liabilities.length > 0 && (
            <div className="border-t border-zinc-900/60 pt-3 flex justify-between items-center font-bold text-xs mt-4">
              <span className="text-zinc-300">Total Consolidating Debt Liability</span>
              <span className="text-rose-400 font-mono">{formatCurrency(totalLiabilities)}</span>
            </div>
          )}
        </div>
      </div>

      {/* 3. SHIELD ADVICE */}
      <div className="bg-zinc-900/30 border border-zinc-900 rounded-2xl p-5 flex items-start gap-4">
        <div className="p-2 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-xl shrink-0">
          <Scale className="w-5 h-5" />
        </div>
        <div>
          <span className="block text-xs font-bold font-sans text-zinc-200">Leverage & Arbitrage Advisory</span>
          <p className="text-[11px] text-zinc-400 leading-relaxed font-sans mt-1">
            Standard balance sheet arbitrage dictates that if your cash yields (Treasury bills, USDT pools) exceed your average debt APR, keeping debt active is mathematically optimal. However, credit card balances incurring {liabilities.find(l => l.category === 'Credit Card')?.interestRate || 18.2}% APR constitute compounding wealth leaks and must be liquidated immediately using surplus checking balances.
          </p>
        </div>
      </div>
    </div>
  );
}
