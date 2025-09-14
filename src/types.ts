export interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: Date;
  isQuickAdd?: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  total: number;
}

export interface QuickAddItem {
  id: string;
  name: string;
  amount: number;
  category: string;
  description: string;
}

export interface Stats {
  daily: number;
  weekly: number;
  monthly: number;
}

export interface Bill {
  id: string;
  name: string;
  provider: string;
  amount: number;
  dueDate: string;
  frequency: string;
  status: string;
  cutoffDate?: string;
}

export interface Card {
  id: string;
  name: string;
  lastFour: string;
  type: string;
  creditLimit: number;
  available: number;
  used: number;
  dueDate: string;
}

export interface Wallet {
  id: string;
  name: string;
  type: string;
  balance: number;
  icon: string;
  lastTransaction?: {
    description: string;
    date: string;
  };
  recentTransactions?: Transaction[];
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: string;
  type: 'income' | 'expense';
  wallet: string;
}
