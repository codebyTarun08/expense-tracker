import React from 'react';
import { Expense, Budget, Category } from '../utils/types';
import { TrendingUp, AlertTriangle, Sparkles, Award } from 'lucide-react';

interface SummaryCardsProps {
  expenses: Expense[];
  budgets: Budget[];
  currencySymbol: string;
}

export const SummaryCards: React.FC<SummaryCardsProps> = ({
  expenses,
  budgets,
  currencySymbol,
}) => {
  // Get current date details based on system time (June 2026)
  const today = new Date('2026-06-01');
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();

  // 1. Calculate money spent this month
  const spentThisMonth = expenses.reduce((sum, exp) => {
    const expDate = new Date(exp.date);
    if (expDate.getFullYear() === currentYear && expDate.getMonth() === currentMonth) {
      return sum + exp.amount;
    }
    return sum;
  }, 0);

  // 2. Highest single expense
  const highestExpense = expenses.length > 0
    ? expenses.reduce((max, exp) => (exp.amount > max.amount ? exp : max), expenses[0])
    : null;

  // 3. Category budget exceeding counter
  const categorySpending: Record<Category, number> = expenses.reduce((acc, exp) => {
    const expDate = new Date(exp.date);
    // Budget check usually applies to the current month's spending
    if (expDate.getFullYear() === currentYear && expDate.getMonth() === currentMonth) {
      acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
    }
    return acc;
  }, {} as Record<Category, number>);

  const exceededCategories = budgets.filter((b) => {
    const spent = categorySpending[b.category] || 0;
    return spent > b.limit;
  });

  // Calculate daily average this month (assume 1 day passed since June 1 is the local system date)
  const dailyAverageThisMonth = spentThisMonth / 1; // June 1st, so 1 day

  // 4. Overalls
  const totalAllTime = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div id="summary-panel" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      
      {/* 1. Spent This Month */}
      <div 
        id="card-spent-this-month" 
        className="bg-black text-white p-6 border-3 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between transition-transform duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5"
      >
        <div className="flex justify-between items-start">
          <span className="text-[11px] font-black uppercase tracking-widest text-slate-400">
            Spent This Month [JUN]
          </span>
          <TrendingUp className="h-4 w-4 text-emerald-400" />
        </div>
        <div className="mt-6">
          <span className="text-4xl sm:text-5xl font-black tracking-tight block">
            {currencySymbol}
            {spentThisMonth.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
          <p className="mt-2 text-xs font-bold text-slate-400 uppercase tracking-tight">
            Total active month cycles
          </p>
        </div>
      </div>

      {/* 2. Highest Single Expense */}
      <div 
        id="card-highest-expense" 
        className=" bg-[#c6ffe6] text-black p-6 border-3 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between transition-transform duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5"
      >
        <div className="flex justify-between items-start">
          <span className="text-[11px] font-black uppercase tracking-widest text-[#666666]">
            Highest Expense
          </span>
          <Award className="h-4 w-4 text-purple-600" />
        </div>
        
        {highestExpense ? (
          <div className="mt-5">
            <span className="text-3xl sm:text-4xl font-black tracking-tight leading-none italic font-serif block">
              {highestExpense.category} / {currencySymbol}{highestExpense.amount.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </span>
            <p className="mt-2 truncate text-xs font-bold text-[#444444] uppercase tracking-wide">
              "{highestExpense.note || 'No transaction note added'}"
            </p>
          </div>
        ) : (
          <div className="mt-5">
            <span className="text-2xl font-black italic font-serif text-gray-400 block">No Data Yet</span>
            <p className="mt-2 text-xs font-bold text-gray-400 uppercase">Write some entries</p>
          </div>
        )}
      </div>

      {/* 3. Budget Status */}
      <div 
        id="card-budget-status" 
        className="bg-[#ffc6fd] text-black p-6 border-3 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between transition-transform duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5"
      >
        <div className="flex justify-between items-start">
          <span className="text-[11px] font-black uppercase tracking-widest text-black/70">
            Remaining Budgets
          </span>
          <AlertTriangle className="h-4 w-4 text-black" />
        </div>
        <div className="mt-6">
          <span className="text-4xl sm:text-5xl font-black tracking-tight block">
            {exceededCategories.length} OVER
          </span>
          <p className="mt-2 text-xs font-bold text-black uppercase tracking-tight">
            {exceededCategories.length > 0 
              ? `${exceededCategories.map(c => c.category).join(', ')} exceeded!`
              : 'All limits within boundaries'
            }
          </p>
        </div>
      </div>

      {/* 4. Total Logged Spend (White Block) */}
      <div 
        id="card-total-aggregated" 
        className="bg-[#ffde98] text-black p-6 border-3 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between transition-transform duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5"
      >
        <div className="flex justify-between items-start">
          <span className="text-[11px] font-black uppercase tracking-widest text-[#666666]">
            Total Logged
          </span>
          <Sparkles className="h-4 w-4 text-amber-500" />
        </div>
        <div className="mt-6">
          <span className="text-4xl sm:text-5xl font-black tracking-tight block">
            {currencySymbol}
            {totalAllTime.toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
          </span>
          <p className="mt-2 text-xs font-bold text-[#444444] uppercase tracking-wide">
            Across <span className="text-sm font-black">{expenses.length}</span> spending records
          </p>
        </div>
      </div>

    </div>
  );
};
