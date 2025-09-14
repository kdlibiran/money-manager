import { useState, useEffect } from '@lynx-js/react';
import './App.css';
import { LandingPage } from './components/LandingPage';
import { AddExpensePage } from './components/AddExpensePage';
import { CardsPage } from './components/CardsPage';
import { BillsPage } from './components/BillsPage';
import { TransactionsPage } from './components/TransactionsPage';
import { Navbar } from './components/Navbar';
import { storageService } from './services/storage';
import type { Expense, Transaction } from './types';

type Page = 'home' | 'expenses' | 'cards' | 'transactions' | 'bills';

export function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    // Initialize storage with empty data if none exists
    storageService.initializeEmptyData();

    // Load data from storage
    setExpenses(storageService.getExpenses());
    setTransactions(storageService.getTransactions());
  }, []);

  const handleNavigation = (page: string) => {
    setCurrentPage(page as Page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <LandingPage expenses={expenses} />;
      case 'expenses':
        return <AddExpensePage />;
      case 'cards':
        return <CardsPage />;
      case 'transactions':
        return <TransactionsPage transactions={transactions} />;
      case 'bills':
        return <BillsPage />;
      default:
        return <LandingPage expenses={expenses} />;
    }
  };

  return (
    <view className="App">
      <view className="Layout">
        {renderPage()}
        <Navbar currentPage={currentPage} onNavigate={handleNavigation} />
      </view>
    </view>
  );
}
