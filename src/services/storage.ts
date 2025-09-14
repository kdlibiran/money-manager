import type {
  Expense,
  Bill,
  Card,
  Wallet,
  Transaction,
  QuickAddItem,
} from '../types';

const STORAGE_KEYS = {
  EXPENSES: 'money_manager_expenses',
  QUICK_ADD_ITEMS: 'money_manager_quick_add_items',
  BILLS: 'money_manager_bills',
  CARDS: 'money_manager_cards',
  WALLETS: 'money_manager_wallets',
  TRANSACTIONS: 'money_manager_transactions',
} as const;

class StorageService {
  private getItem<T>(key: string): T[] {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.error(`Error reading from localStorage for key ${key}:`, error);
      return [];
    }
  }

  private setItem<T>(key: string, data: T[]): void {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error(`Error writing to localStorage for key ${key}:`, error);
    }
  }

  // Expenses
  getExpenses(): Expense[] {
    return this.getItem<Expense>(STORAGE_KEYS.EXPENSES);
  }

  setExpenses(expenses: Expense[]): void {
    this.setItem(STORAGE_KEYS.EXPENSES, expenses);
  }

  addExpense(expense: Expense): void {
    const expenses = this.getExpenses();
    expenses.push(expense);
    this.setExpenses(expenses);
  }

  // Quick Add Items
  getQuickAddItems(): QuickAddItem[] {
    return this.getItem<QuickAddItem>(STORAGE_KEYS.QUICK_ADD_ITEMS);
  }

  setQuickAddItems(quickAddItems: QuickAddItem[]): void {
    this.setItem(STORAGE_KEYS.QUICK_ADD_ITEMS, quickAddItems);
  }

  // Bills
  getBills(): Bill[] {
    return this.getItem<Bill>(STORAGE_KEYS.BILLS);
  }

  setBills(bills: Bill[]): void {
    this.setItem(STORAGE_KEYS.BILLS, bills);
  }

  addBill(bill: Bill): void {
    const bills = this.getBills();
    bills.push(bill);
    this.setBills(bills);
  }

  updateBill(id: string, updatedBill: Partial<Bill>): void {
    const bills = this.getBills();
    const index = bills.findIndex((bill) => bill.id === id);
    if (index !== -1) {
      bills[index] = { ...bills[index], ...updatedBill };
      this.setBills(bills);
    }
  }

  deleteBill(id: string): void {
    const bills = this.getBills();
    this.setBills(bills.filter((bill) => bill.id !== id));
  }

  // Cards
  getCards(): Card[] {
    return this.getItem<Card>(STORAGE_KEYS.CARDS);
  }

  setCards(cards: Card[]): void {
    this.setItem(STORAGE_KEYS.CARDS, cards);
  }

  addCard(card: Card): void {
    const cards = this.getCards();
    cards.push(card);
    this.setCards(cards);
  }

  updateCard(id: string, updatedCard: Partial<Card>): void {
    const cards = this.getCards();
    const index = cards.findIndex((card) => card.id === id);
    if (index !== -1) {
      cards[index] = { ...cards[index], ...updatedCard };
      this.setCards(cards);
    }
  }

  deleteCard(id: string): void {
    const cards = this.getCards();
    this.setCards(cards.filter((card) => card.id !== id));
  }

  // Wallets
  getWallets(): Wallet[] {
    return this.getItem<Wallet>(STORAGE_KEYS.WALLETS);
  }

  setWallets(wallets: Wallet[]): void {
    this.setItem(STORAGE_KEYS.WALLETS, wallets);
  }

  addWallet(wallet: Wallet): void {
    const wallets = this.getWallets();
    wallets.push(wallet);
    this.setWallets(wallets);
  }

  updateWallet(id: string, updatedWallet: Partial<Wallet>): void {
    const wallets = this.getWallets();
    const index = wallets.findIndex((wallet) => wallet.id === id);
    if (index !== -1) {
      wallets[index] = { ...wallets[index], ...updatedWallet };
      this.setWallets(wallets);
    }
  }

  deleteWallet(id: string): void {
    const wallets = this.getWallets();
    this.setWallets(wallets.filter((wallet) => wallet.id !== id));
  }

  // Transactions
  getTransactions(): Transaction[] {
    return this.getItem<Transaction>(STORAGE_KEYS.TRANSACTIONS);
  }

  setTransactions(transactions: Transaction[]): void {
    this.setItem(STORAGE_KEYS.TRANSACTIONS, transactions);
  }

  addTransaction(transaction: Transaction): void {
    const transactions = this.getTransactions();
    transactions.push(transaction);
    this.setTransactions(transactions);
  }

  // Initialize empty data if none exists
  initializeEmptyData(): void {
    if (this.getExpenses().length === 0) {
      // Initialize with empty arrays
      this.setExpenses([]);
      this.setBills([]);
      this.setCards([]);
      this.setWallets([]);
      this.setTransactions([]);
    }
  }

  // Clear all data (for testing)
  clearAllData(): void {
    Object.values(STORAGE_KEYS).forEach((key) => {
      localStorage.removeItem(key);
    });
  }
}

export const storageService = new StorageService();
