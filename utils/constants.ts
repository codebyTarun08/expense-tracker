import { Category, Expense, Budget } from './types';

export interface CategorySpec {
  id: Category;
  label: string;
  color: string;       // Tailwind text and outline color classes
  bgLight: string;     // Tailwind light background color classes
  bgColor: string;     // Tailwind background color classes
  borderColor: string; // Tailwind border color classes
  gradient: string;    // CSS/Tailwind gradient
  glow: string;        // Shadow/glow color class
}

export const CATEGORIES: Record<Category, CategorySpec> = {
  Food: {
    id: 'Food',
    label: 'Food & Dining',
    color: 'text-amber-600 dark:text-amber-400',
    bgLight: 'bg-amber-50 dark:bg-amber-950/30',
    bgColor: 'bg-amber-500',
    borderColor: 'border-amber-200 dark:border-amber-900',
    gradient: 'from-amber-400 to-orange-500',
    glow: 'shadow-amber-500/10'
  },
  Transport: {
    id: 'Transport',
    label: 'Transportation',
    color: 'text-sky-600 dark:text-sky-400',
    bgLight: 'bg-sky-50 dark:bg-sky-950/30',
    bgColor: 'bg-sky-500',
    borderColor: 'border-sky-200 dark:border-sky-900',
    gradient: 'from-sky-400 to-blue-500',
    glow: 'shadow-sky-500/10'
  },
  Bills: {
    id: 'Bills',
    label: 'Bills & Utilities',
    color: 'text-red-500 dark:text-red-400',
    bgLight: 'bg-red-50 dark:bg-red-950/30',
    bgColor: 'bg-red-500',
    borderColor: 'border-red-200 dark:border-red-900',
    gradient: 'from-red-400 to-rose-500',
    glow: 'shadow-red-500/10'
  },
  Entertainment: {
    id: 'Entertainment',
    label: 'Entertainment',
    color: 'text-purple-600 dark:text-purple-400',
    bgLight: 'bg-purple-50 dark:bg-purple-950/30',
    bgColor: 'bg-purple-500',
    borderColor: 'border-purple-200 dark:border-purple-900',
    gradient: 'from-purple-400 to-indigo-500',
    glow: 'shadow-purple-500/10'
  },
  Other: {
    id: 'Other',
    label: 'Other Spendings',
    color: 'text-gray-600 dark:text-gray-400',
    bgLight: 'bg-gray-100 dark:bg-gray-800/30',
    bgColor: 'bg-gray-500',
    borderColor: 'border-gray-200 dark:border-gray-800',
    gradient: 'from-gray-400 to-slate-500',
    glow: 'shadow-gray-500/10'
  }
};

export const INITIAL_BUDGETS: Budget[] = [
  { category: 'Food', limit: 400 },
  { category: 'Transport', limit: 150 },
  { category: 'Bills', limit: 600 },
  { category: 'Entertainment', limit: 200 },
  { category: 'Other', limit: 150 }
];

export const INITIAL_EXPENSES: Expense[] = [
  {
    id: 'exp-1',
    amount: 45.50,
    category: 'Food',
    date: '2026-06-01',
    note: 'Premium dinner with colleagues'
  },
  {
    id: 'exp-2',
    amount: 12.00,
    category: 'Transport',
    date: '2026-06-01',
    note: 'Subway pass transit'
  },
  {
    id: 'exp-3',
    amount: 320.00,
    category: 'Bills',
    date: '2026-05-28',
    note: 'Electricity and fiber broadband subscription'
  },
  {
    id: 'exp-4',
    amount: 120.00,
    category: 'Food',
    date: '2026-05-20',
    note: 'Weekly gourmet grocery haul'
  },
  {
    id: 'exp-5',
    amount: 65.00,
    category: 'Entertainment',
    date: '2026-05-15',
    note: 'Live concert ticket discount'
  },
  {
    id: 'exp-6',
    amount: 35.00,
    category: 'Other',
    date: '2026-05-10',
    note: 'Replacement desk cell charger'
  },
  {
    id: 'exp-7',
    amount: 25.00,
    category: 'Transport',
    date: '2026-05-05',
    note: 'Shared cab back from airport'
  },
  {
    id: 'exp-8',
    amount: 88.00,
    category: 'Entertainment',
    date: '2026-04-20',
    note: 'Weekend amusement park entrance'
  }
];

export const CURRENCY_LIST = [
  { code: 'USD', symbol: '$', label: 'US Dollar ($)' },
  { code: 'EUR', symbol: '€', label: 'Euro (€)' },
  { code: 'GBP', symbol: '£', label: 'British Pound (£)' },
  { code: 'INR', symbol: '₹', label: 'Indian Rupee (₹)' },
  { code: 'JPY', symbol: '¥', label: 'Japanese Yen (¥)' },
  { code: 'CAD', symbol: 'CA$', label: 'Canadian Dollar (CA$)' }
];
