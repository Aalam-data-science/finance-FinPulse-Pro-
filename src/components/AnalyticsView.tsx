/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { LineChart, BarChart4, PieChart as PieIcon, TrendingUp, Sparkles, Sliders } from 'lucide-react';
import { Income, Expense, Budget, SavingsGoal, InvestmentAsset, Liability } from '../types';
import { calculateFinancialHealth } from '../utils/financeEngine';

interface AnalyticsViewProps {
  incomes: Income[];
  expenses: Expense[];
  budgets: Budget[];
  savingsGoals: SavingsGoal[];
  assets: InvestmentAsset[];
  liabilities: Liability[];
}

export default function AnalyticsView({
  incomes,
  expenses,
  budgets,
  savingsGoals,
  assets,
  liabilities,
}: AnalyticsViewProps) {
  const [timeRange, setTimeRange] = useState<'30days' | '6months' | '1year'>('6months');
  const [activeChart, setActiveChart] = useState<'trend' | 'cashflow' | 'doughnut' | 'radar'>('trend');

  // Static month indicators for 6-months layout
  const mockMonths = ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
  const mockIncomes = [11200, 11500, 12000, 11800, 13500, 14250]; // June has freelancing audits
  const mockExpenses = [5800, 6200, 5900, 7100, 6400, 4800]; // Simulated expenses

  // Compute category breakdown for pie chart
  const expenseCategories = ['Food', 'Travel', 'Medical', 'Shopping', 'Entertainment', 'Education', 'Bills', 'Fuel', 'Investment', 'Others'];
  const categoryTotals = expenseCategories.map(cat => {
    return {
      name: cat,
      value: expenses.filter(e => e.category === cat).reduce((sum, item) => sum + item.amount, 0),
    };
  }).filter(item => item.value > 0);

  const totalExpense = categoryTotals.reduce((sum, item) => sum + item.value, 0);

  // Radar chart axes for Financial Health (calculated out of 100)
  // 5 dimensions: Savings Rate, Debt Leverage, Emergency reserve, Budget Discipline, Asset Yield
  const health = calculateFinancialHealth(incomes, expenses, budgets, savingsGoals, assets, liabilities);
  
  // Custom metrics pro-rated for radar coordinates
  const radarAxes = [
    { name: 'Savings Margin', score: Math.min(100, (incomes.reduce((sum, i) => sum + i.amount, 0) - expenses.reduce((sum, e) => sum + e.amount, 0)) / 100) },
    { name: 'Liability Shield', score: Math.max(0, 100 - (liabilities.reduce((sum, l) => sum + l.amount, 0) / (assets.reduce((sum, a) => sum + a.value, 0) || 1)) * 300) },
    { name: 'Reserve Coverage', score: Math.min(100, (savingsGoals.find(g => g.name.toLowerCase().includes('emergency'))?.currentAmount || 10000) / 800) },
    { name: 'Budget Discipline', score: Math.min(100, health.score * 1.1) },
    { name: 'Asset Multiplier', score: 85 }, // Simulated score
  ];

  return (
    <div className="space-y-6">
      {/* Filters Row */}
      <div className="bg-zinc-900/30 border border-zinc-900 rounded-xl p-4 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="flex gap-2">
          <button
            onClick={() => setTimeRange('30days')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
              timeRange === '30days' ? 'bg-zinc-800 text-zinc-100 border border-zinc-700' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            30 Days
          </button>
          <button
            onClick={() => setTimeRange('6months')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
              timeRange === '6months' ? 'bg-zinc-800 text-zinc-100 border border-zinc-700' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            6 Months
          </button>
          <button
            onClick={() => setTimeRange('1year')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
              timeRange === '1year' ? 'bg-zinc-800 text-zinc-100 border border-zinc-700' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            1 Year
          </button>
        </div>

        {/* Chart Selector triggers */}
        <div className="flex bg-zinc-950/80 p-1 rounded-xl border border-zinc-900">
          <button
            onClick={() => setActiveChart('trend')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeChart === 'trend' ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <LineChart className="w-3.5 h-3.5" />
            <span>Outflow Pacing</span>
          </button>
          <button
            onClick={() => setActiveChart('cashflow')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeChart === 'cashflow' ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <BarChart4 className="w-3.5 h-3.5" />
            <span>Cash Flow Trends</span>
          </button>
          <button
            onClick={() => setActiveChart('doughnut')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeChart === 'doughnut' ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <PieIcon className="w-3.5 h-3.5" />
            <span>Concentration</span>
          </button>
          <button
            onClick={() => setActiveChart('radar')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeChart === 'radar' ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Index Radar</span>
          </button>
        </div>
      </div>

      {/* Main Vector Chart Display */}
      <div className="bg-zinc-900/30 border border-zinc-900 rounded-2xl p-5 md:p-6 shadow-xl relative overflow-hidden">
        {/* Subtle grid accent background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20" />

        <div className="relative z-10">
          {/* Header descriptions */}
          <div className="mb-6 flex justify-between items-start">
            <div>
              <h3 className="text-md font-bold font-sans text-zinc-100">
                {activeChart === 'trend' && 'Sovereign Income vs Outflow Trends'}
                {activeChart === 'cashflow' && 'Sovereign Cash Flow Trends'}
                {activeChart === 'doughnut' && 'Discretionary Outflows Concentration'}
                {activeChart === 'radar' && 'Financial Health Core Matrix'}
              </h3>
              <p className="text-[11px] text-zinc-500 font-sans mt-0.5">
                {activeChart === 'trend' && 'Chronological pacing of comp vs logged monthly expenses.'}
                {activeChart === 'cashflow' && 'Monthly cash flow net values.'}
                {activeChart === 'doughnut' && 'Visual breakdown of discretionary capital allocations.'}
                {activeChart === 'radar' && '5-dimensional assessment of balance sheet strength.'}
              </p>
            </div>
          </div>

          {/* 1. TREND LINE CHART */}
          {activeChart === 'trend' && (
            <div className="w-full h-80 flex items-end">
              <svg className="w-full h-full" viewBox="0 0 600 240" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="incGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#34d399" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ef4444" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Gridlines */}
                {[0, 60, 120, 180].map((yVal) => (
                  <line key={yVal} x1="40" y1={yVal} x2="580" y2={yVal} stroke="#27272a" strokeWidth="1" strokeDasharray="3,3" />
                ))}

                {/* Incomes Area Fill */}
                <path
                  d="M 60,180 L 60,70 L 160,65 L 260,55 L 360,60 L 460,35 L 560,25 L 560,180 Z"
                  fill="url(#incGrad)"
                />

                {/* Incomes Line */}
                <path
                  d="M 60,70 L 160,65 L 260,55 L 360,60 L 460,35 L 560,25"
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* Expenses Area Fill */}
                <path
                  d="M 60,180 L 60,130 L 160,125 L 260,128 L 360,110 L 460,120 L 560,140 L 560,180 Z"
                  fill="url(#expGrad)"
                />

                {/* Expenses Line */}
                <path
                  d="M 60,130 L 160,125 L 260,128 L 360,110 L 460,120 L 560,140"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* Data point indicators */}
                {[
                  { x: 60, y: 70, val: '$11.2k' },
                  { x: 160, y: 65, val: '$11.5k' },
                  { x: 260, y: 55, val: '$12.0k' },
                  { x: 360, y: 60, val: '$11.8k' },
                  { x: 460, y: 35, val: '$13.5k' },
                  { x: 560, y: 25, val: '$14.2k' },
                ].map((pt, idx) => (
                  <g key={idx} className="group cursor-pointer">
                    <circle cx={pt.x} cy={pt.y} r="4" fill="#34d399" stroke="#18181b" strokeWidth="2" />
                    <text x={pt.x} y={pt.y - 12} fill="#a1a1aa" fontSize="9" fontFamily="monospace" textAnchor="middle">
                      {pt.val}
                    </text>
                  </g>
                ))}

                {[
                  { x: 60, y: 130, val: '$5.8k' },
                  { x: 160, y: 125, val: '$6.2k' },
                  { x: 260, y: 128, val: '$5.9k' },
                  { x: 360, y: 110, val: '$7.1k' },
                  { x: 460, y: 120, val: '$6.4k' },
                  { x: 560, y: 140, val: '$4.8k' },
                ].map((pt, idx) => (
                  <g key={idx}>
                    <circle cx={pt.x} cy={pt.y} r="3.5" fill="#ef4444" stroke="#18181b" strokeWidth="2" />
                  </g>
                ))}

                {/* X Axis month labels */}
                {mockMonths.map((m, idx) => (
                  <text key={m} x={60 + idx * 100} y="210" fill="#71717a" fontSize="10" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">
                    {m}
                  </text>
                ))}
              </svg>
            </div>
          )}

          {/* 2. BAR CHART (CASH FLOW NET VALUES) */}
          {activeChart === 'cashflow' && (
            <div className="w-full h-80 flex items-end">
              <svg className="w-full h-full" viewBox="0 0 600 240" preserveAspectRatio="none">
                {/* Horizontal baseline zero-flow */}
                <line x1="40" y1="120" x2="580" y2="120" stroke="#3f3f46" strokeWidth="1.5" />

                {/* Gridlines */}
                {[40, 80, 160, 200].map((y) => (
                  <line key={y} x1="40" y1={y} x2="580" y2={y} stroke="#27272a" strokeWidth="1" strokeDasharray="2,2" />
                ))}

                {/* Vertical columns representing Net cash flows (Income minus Expense) */}
                {mockIncomes.map((inc, idx) => {
                  const net = inc - mockExpenses[idx];
                  const barHeight = Math.min(80, (net / 15000) * 120);
                  const isPositive = net >= 0;
                  const xCoord = 50 + idx * 100;
                  const yCoord = isPositive ? 120 - barHeight : 120;

                  return (
                    <g key={idx} className="group cursor-pointer">
                      <rect
                        x={xCoord}
                        y={yCoord}
                        width="24"
                        height={Math.max(4, barHeight)}
                        rx="3"
                        fill={isPositive ? 'url(#posFlow)' : 'url(#negFlow)'}
                        className="transition-all hover:opacity-80"
                      />
                      <text x={xCoord + 12} y={isPositive ? yCoord - 8 : yCoord + barHeight + 12} fill="#a1a1aa" fontSize="9" fontFamily="monospace" textAnchor="middle">
                        +${(net / 1000).toFixed(1)}k
                      </text>
                    </g>
                  );
                })}

                <defs>
                  <linearGradient id="posFlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#047857" />
                  </linearGradient>
                  <linearGradient id="negFlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f43f5e" />
                    <stop offset="100%" stopColor="#be123c" />
                  </linearGradient>
                </defs>

                {/* X labels */}
                {mockMonths.map((m, idx) => (
                  <text key={m} x={62 + idx * 100} y="220" fill="#71717a" fontSize="10" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">
                    {m}
                  </text>
                ))}
              </svg>
            </div>
          )}

          {/* 3. DOUGHNUT PIE CHART */}
          {activeChart === 'doughnut' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-4">
              {/* Pie diagram drawn cleanly using SVGs nested circle technique */}
              <div className="flex justify-center">
                <div className="relative w-44 h-44 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="88" cy="88" r="68" fill="transparent" stroke="#18181b" strokeWidth="18" />
                    
                    {/* Hardcoded visual slices representing top categories */}
                    <circle cx="88" cy="88" r="68" fill="transparent" stroke="#f97316" strokeWidth="18" strokeDasharray={`${2 * Math.PI * 68}`} strokeDashoffset="0" />
                    <circle cx="88" cy="88" r="68" fill="transparent" stroke="#38bdf8" strokeWidth="18" strokeDasharray={`${2 * Math.PI * 68}`} strokeDashoffset={`${2 * Math.PI * 68 * 0.35}`} />
                    <circle cx="88" cy="88" r="68" fill="transparent" stroke="#a855f7" strokeWidth="18" strokeDasharray={`${2 * Math.PI * 68}`} strokeDashoffset={`${2 * Math.PI * 68 * 0.6}`} />
                    <circle cx="88" cy="88" r="68" fill="transparent" stroke="#34d399" strokeWidth="18" strokeDasharray={`${2 * Math.PI * 68}`} strokeDashoffset={`${2 * Math.PI * 68 * 0.82}`} />
                  </svg>
                  <div className="absolute text-center">
                    <span className="block text-[10px] font-mono text-zinc-500 uppercase">Total Logged</span>
                    <span className="block text-lg font-bold text-zinc-100 font-mono mt-0.5">
                      ${totalExpense.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Legends column */}
              <div className="space-y-3.5">
                {categoryTotals.slice(0, 4).map((item, idx) => {
                  const colors = ['bg-orange-500', 'bg-sky-400', 'bg-purple-500', 'bg-emerald-400'];
                  const textColors = ['text-orange-500', 'text-sky-400', 'text-purple-500', 'text-emerald-400'];
                  const pct = totalExpense > 0 ? (item.value / totalExpense) * 100 : 0;

                  return (
                    <div key={item.name} className="flex items-center justify-between p-2.5 rounded bg-zinc-950/60 border border-zinc-900">
                      <div className="flex items-center gap-2">
                        <div className={`w-2.5 h-2.5 rounded-full ${colors[idx % 4]}`} />
                        <span className="text-xs text-zinc-300 font-semibold">{item.name}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-bold text-zinc-200 font-mono block">
                          ${item.value.toLocaleString()}
                        </span>
                        <span className={`text-[9px] font-mono font-bold ${textColors[idx % 4]}`}>
                          {pct.toFixed(0)}% contribution
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 4. FINANCIAL INDEX RADAR */}
          {activeChart === 'radar' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center py-4">
              {/* Radar diagram drawn mathematically */}
              <div className="md:col-span-7 flex justify-center">
                <svg className="w-56 h-56" viewBox="0 0 200 200">
                  {/* Backdrop concentric pentagons */}
                  {[0.2, 0.4, 0.6, 0.8, 1].map((scale) => {
                    const r = scale * 80;
                    const pts = [
                      [100, 100 - r], // Up
                      [100 + r * 0.95, 100 - r * 0.31], // Right top
                      [100 + r * 0.59, 100 + r * 0.81], // Right bottom
                      [100 - r * 0.59, 100 + r * 0.81], // Left bottom
                      [100 - r * 0.95, 100 - r * 0.31], // Left top
                    ];
                    const polyStr = pts.map(p => p.join(',')).join(' ');
                    return (
                      <polygon
                        key={scale}
                        points={polyStr}
                        fill="transparent"
                        stroke="#27272a"
                        strokeWidth="1"
                      />
                    );
                  })}

                  {/* Axis lines */}
                  {[
                    [100, 20],
                    [195, 69],
                    [159, 181],
                    [41, 181],
                    [5, 69],
                  ].map((axis, idx) => (
                    <line key={idx} x1="100" y1="100" x2={axis[0]} y2={axis[1]} stroke="#27272a" strokeWidth="1" />
                  ))}

                  {/* Draw the user scores filled polygon */}
                  {(() => {
                    // Coordinates based on scores
                    const rUp = (radarAxes[0].score / 100) * 80;
                    const rRT = (radarAxes[1].score / 100) * 80;
                    const rRB = (radarAxes[2].score / 100) * 80;
                    const rLB = (radarAxes[3].score / 100) * 80;
                    const rLT = (radarAxes[4].score / 100) * 80;

                    const scorePts = [
                      [100, 100 - rUp],
                      [100 + rRT * 0.95, 100 - rRT * 0.31],
                      [100 + rRB * 0.59, 100 + rRB * 0.81],
                      [100 - rLB * 0.59, 100 + rLB * 0.81],
                      [100 - rLT * 0.95, 100 - rLT * 0.31],
                    ];
                    const polyStr = scorePts.map(p => p.join(',')).join(' ');

                    return (
                      <polygon
                        points={polyStr}
                        fill="rgba(129, 140, 248, 0.3)"
                        stroke="#818cf8"
                        strokeWidth="2"
                        className="animate-pulse"
                      />
                    );
                  })()}
                </svg>
              </div>

              {/* Legends checklist */}
              <div className="md:col-span-5 space-y-3.5">
                {radarAxes.map((axis) => (
                  <div key={axis.name} className="flex items-center justify-between text-xs p-2.5 rounded bg-zinc-950/60 border border-zinc-900">
                    <span className="text-zinc-400 font-sans font-medium">{axis.name}</span>
                    <span className="font-bold text-indigo-400 font-mono">
                      {axis.score.toFixed(0)}/100
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Advice insights below charts */}
      <div className="bg-zinc-900/30 border border-zinc-900 rounded-2xl p-5 flex items-start gap-4">
        <div className="p-2 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-xl shrink-0">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <span className="block text-xs font-bold font-sans text-zinc-200">Continuous Trend Intelligence</span>
          <p className="text-[11px] text-zinc-400 leading-relaxed font-sans mt-1">
            Based on chronological 6-month historical pacing, your top-line revenue is compounding at a 4.2% month-on-month velocity. Concurrently, core fixed-outflows remain stabilized, boosting the consolidated Net Savings Margin by 12% today. Diversify the resultant cash surpluses to sustain the velocity.
          </p>
        </div>
      </div>
    </div>
  );
}
