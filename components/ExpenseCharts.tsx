"use client"
import React, { useState } from 'react';
import { Expense, Budget, Category } from '../utils/types';
import { CATEGORIES } from '../utils/constants';
import { DollarSign, ShieldAlert, CheckCircle2, Award } from 'lucide-react';

interface ExpenseChartsProps {
  expenses: Expense[];
  budgets: Budget[];
  currencySymbol: string;
}

export const ExpenseCharts: React.FC<ExpenseChartsProps> = ({
  expenses,
  budgets,
  currencySymbol,
}) => {
  const [hoveredCategory, setHoveredCategory] = useState<Category | null>(null);

  // Get current date details (June 2026)
  const today = new Date('2026-06-01');
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();

  // Aggregate spending per category for "this month"
  const monthlyCategoryTotals = budgets.reduce((acc, b) => {
    const total = expenses.reduce((sum, exp) => {
      const expDate = new Date(exp.date);
      if (
        expDate.getFullYear() === currentYear &&
        expDate.getMonth() === currentMonth &&
        exp.category === b.category
      ) {
        return sum + exp.amount;
      }
      return sum;
    }, 0);
    acc[b.category] = total;
    return acc;
  }, {} as Record<Category, number>);

  // Aggregate overall (all-time) category totals for the donut chart
  const overallCategoryTotals = Object.keys(CATEGORIES).reduce((acc, catKey) => {
    const category = catKey as Category;
    const total = expenses
      .filter((e) => e.category === category)
      .reduce((sum, e) => sum + e.amount, 0);
    acc[category] = total;
    return acc;
  }, {} as Record<Category, number>);

  const overallTotal = Object.values(overallCategoryTotals).reduce((sum, val) => sum + val, 0);

  // Calculate donut segments
  let cumulativePercent = 0;
  const donutSegments = Object.entries(overallCategoryTotals)
    .map(([cat, total]) => {
      const percentage = overallTotal > 0 ? (total / overallTotal) * 100 : 0;
      const startPercent = cumulativePercent;
      cumulativePercent += percentage;
      return {
        category: cat as Category,
        total,
        percentage,
        startPercent,
        endPercent: cumulativePercent,
      };
    })
    .filter((seg) => seg.percentage > 0);

  // Helper variables for rendering the SVG circle
  const size = 200;
  const radius = 68;
  const strokeWidth = 26;
  const circumference = 2 * Math.PI * radius;

  // solid colors to map category IDs
  const BRUTALIST_COLORS: Record<Category, { fill: string; border: string; bgSoft: string }> = {
    Food: { fill: 'bg-[#fbbf24]', border: 'border-[#fbbf24]', bgSoft: 'bg-amber-100' },
    Transport: { fill: 'bg-[#2563eb]', border: 'border-[#2563eb]', bgSoft: 'bg-blue-100' },
    Bills: { fill: 'bg-[#ef4444]', border: 'border-[#ef4444]', bgSoft: 'bg-red-100' },
    Entertainment: { fill: 'bg-[#a855f7]', border: 'border-[#a855f7]', bgSoft: 'bg-purple-100' },
    Other: { fill: 'bg-[#64748b]', border: 'border-[#64748b]', bgSoft: 'bg-slate-200' },
  };

  return (
    <div id="analytics-section" className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
      
      {/* 1. Share of Wallet / Spend Distribution Donut Chart */}
      <div 
        id="spend-distribution-chart" 
        className="border-3 border-black bg-white p-6 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between"
      >
        <div className="mb-4">
          <h3 className="text-2xl font-black uppercase border-b-3 border-black pb-2 text-black">
            Category Spread
          </h3>
          <p className="text-xs font-bold uppercase tracking-wide text-slate-400 mt-1">
            Relative distribution of logged cash transactions.
          </p>
        </div>

        {overallTotal === 0 ? (
          <div className="flex h-56 flex-col items-center justify-center text-slate-400 border-2 border-dashed border-gray-300">
            <DollarSign className="mb-2 h-8 w-8 stroke-1 text-slate-300" />
            <p className="text-sm font-bold uppercase tracking-tight">No Expenses Logged Yet</p>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row items-center justify-around gap-6 py-4">
            {/* SVG Donut */}
            <div className="relative h-45 w-45">
              <svg width="100%" height="100%" viewBox={`0 0 ${size} ${size}`}>
                <circle
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="transparent"
                  stroke="#e2e8f0"
                  strokeWidth={strokeWidth}
                />
                {donutSegments.map((seg) => {
                  const strokeOffset = circumference - (seg.percentage / 100) * circumference;
                  const rotation = (seg.startPercent / 100) * 360 - 90;
                  const isHovered = hoveredCategory === seg.category;

                  return (
                    <circle
                      key={seg.category}
                      cx={size / 2}
                      cy={size / 2}
                      r={radius}
                      fill="transparent"
                      stroke={`url(#brut-grad-${seg.category})`}
                      strokeWidth={isHovered ? strokeWidth + 6 : strokeWidth}
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeOffset}
                      transform={`rotate(${rotation} ${size / 2} ${size / 2})`}
                      className="cursor-pointer transition-all duration-250 ease-out"
                      onMouseEnter={() => setHoveredCategory(seg.category)}
                      onMouseLeave={() => setHoveredCategory(null)}
                      style={{ strokeLinecap: 'square' }}
                    />
                  );
                })}
                {/* SVG Definitions with extreme colors */}
                <defs>
                  {Object.keys(CATEGORIES).map((catKey) => {
                    const c = catKey as Category;
                    const hexMap: Record<Category, [string, string]> = {
                      Food: ['#fbbf24', '#f59e0b'],
                      Transport: ['#3b82f6', '#1d4ed8'],
                      Bills: ['#f87171', '#dc2626'],
                      Entertainment: ['#c084fc', '#7e22ce'],
                      Other: ['#94a3b8', '#475569'],
                    };
                    const colors = hexMap[c];
                    return (
                      <linearGradient id={`brut-grad-${c}`} key={c} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={colors[0]} />
                        <stop offset="100%" stopColor={colors[1]} />
                      </linearGradient>
                    );
                  })}
                </defs>
              </svg>

              {/* Central readout panel */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-2 pointer-events-none">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#666666]">
                  {hoveredCategory ? hoveredCategory : 'Overall'}
                </span>
                <span className="text-xl font-black text-black leading-none mt-1">
                  {currencySymbol}
                  {hoveredCategory
                    ? (overallCategoryTotals[hoveredCategory] || 0).toLocaleString(undefined, { maximumFractionDigits: 0 })
                    : overallTotal.toLocaleString(undefined, { maximumFractionDigits: 0 })
                  }
                </span>
                <span className="text-[10px] text-blue-600 font-bold mt-0.5">
                  {hoveredCategory
                    ? `${((overallCategoryTotals[hoveredCategory] || 0) / overallTotal * 100).toFixed(0)}% SPREAD`
                    : '100.0% COMR'
                  }
                </span>
              </div>
            </div>

            {/* Legend Labels */}
            <div className="flex flex-col gap-2 w-full sm:w-auto">
              {donutSegments.map((seg) => {
                const spec = CATEGORIES[seg.category];
                const brut = BRUTALIST_COLORS[seg.category];
                const isHovered = hoveredCategory === seg.category;
                return (
                  <div
                    key={seg.category}
                    className={`flex items-center gap-3 px-3 py-2 border-2 border-transparent transition-all cursor-pointer ${
                      isHovered ? 'bg-slate-100 border-black scale-102 font-black' : ''
                    }`}
                    onMouseEnter={() => setHoveredCategory(seg.category)}
                    onMouseLeave={() => setHoveredCategory(null)}
                  >
                    <span className={`h-3.5 w-3.5 border-1.5 border-black ${brut.fill}`} />
                    <div className="flex flex-col">
                      <span className="text-xs font-black uppercase text-[#111111]">
                        {spec.id}
                      </span>
                      <span className="text-[10px] font-bold text-gray-505 text-slate-500 font-mono">
                        {currencySymbol}{seg.total.toFixed(0)} ({seg.percentage.toFixed(0)}%)
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 2. Monthly Budget Tracker */}
      <div 
        id="monthly-budget-progress" 
        className="border-3 border-black bg-white p-6 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between"
      >
        <div className="mb-4">
          <h3 className="text-2xl font-black uppercase border-b-3 border-black pb-2 text-black">
            Monthly Limits
          </h3>
          <p className="text-xs font-bold uppercase tracking-wide text-slate-400 mt-1">
            Current June targets comparing actual spend levels against budget caps.
          </p>
        </div>

        <div className="space-y-4">
          {budgets.map((b) => {
            const spent = monthlyCategoryTotals[b.category] || 0;
            const percent = b.limit > 0 ? (spent / b.limit) * 100 : 0;
            const isExceeded = spent > b.limit;
            const brut = BRUTALIST_COLORS[b.category];

            return (
              <div key={b.category} id={`budget-progress-${b.category}`} className="group">
                <div className="flex justify-between items-baseline mb-1">
                  <div className="flex items-center gap-2">
                    <span className={`h-3 w-3 border border-black ${brut.fill}`} />
                    <span className="text-xs font-black uppercase tracking-tight text-black">
                      {b.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-mono font-bold">
                    <span>{currencySymbol}{spent.toFixed(0)}</span>
                    <span className="opacity-40">/</span>
                    <span className="text-slate-400">{currencySymbol}{b.limit.toFixed(0)}</span>
                  </div>
                </div>

                {/* Brutalist Flat solid progress line */}
                <div className="h-5 w-full bg-slate-100 border-2 border-black rounded-none overflow-hidden relative">
                  <div
                    className={`h-full transition-all duration-350 ${
                      isExceeded ? 'bg-red-500' : 'bg-blue-600'
                    }`}
                    style={{ width: `${Math.min(percent, 100)}%` }}
                  />
                  {/* Indicator label embedded inside bar if space permits */}
                  <span className="absolute inset-0 flex items-center justify-end pr-2 text-[10px] font-black text-black pointer-events-none uppercase">
                    {percent.toFixed(0)}% USED
                  </span>
                </div>

                {/* Helper footnotes */}
                <div className="flex justify-between items-center mt-1 text-[10px] font-bold">
                  {isExceeded ? (
                    <span className="text-red-600 flex items-center gap-1 uppercase">
                      <ShieldAlert className="h-3 w-3 shrink-0" />
                      OVER BY {currencySymbol}{(spent - b.limit).toFixed(0)}!
                    </span>
                  ) : (
                    <span className="text-slate-400 flex items-center gap-1 uppercase">
                      <CheckCircle2 className="h-3 w-3 text-emerald-500 shrink-0" />
                      REMAIN: {currencySymbol}{(b.limit - spent).toFixed(0)}
                    </span>
                  )}
                  <span className="text-gray-400 font-mono">JUNE CYCLE</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
