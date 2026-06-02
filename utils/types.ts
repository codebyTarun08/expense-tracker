export type Category = 'Food' | 'Transport' | 'Bills' | 'Entertainment' | 'Other';

export interface Expense {
  id: string;
  amount: number;
  category: Category;
  date: string; // YYYY-MM-DD
  note?: string;
}

export interface Budget {
  category: Category;
  limit: number;
}

export type DateFilterType = 'all' | 'this-month' | 'last-month' | 'custom';

export interface FilterState {
  category: Category | 'All';
  dateRange: DateFilterType;
  customStartDate: string; // YYYY-MM-DD
  customEndDate: string; // YYYY-MM-DD
}
