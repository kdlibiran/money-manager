import { useState, useEffect } from '@lynx-js/react';
import type { Transaction } from '../types';

interface TransactionsPageProps {
  transactions: Transaction[];
}

type FilterType = 'day' | 'week' | 'month' | 'custom';

export function TransactionsPage({ transactions }: TransactionsPageProps) {
  const [filterType, setFilterType] = useState<FilterType>('month');
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');
  const [filteredTransactions, setFilteredTransactions] = useState<
    Transaction[]
  >([]);

  useEffect(() => {
    const now = new Date();
    let startDate: Date;
    let endDate: Date = new Date(now);

    switch (filterType) {
      case 'day':
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        break;
      case 'week':
        startDate = new Date(now);
        startDate.setDate(now.getDate() - now.getDay());
        break;
      case 'month':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      case 'custom':
        if (customStartDate && customEndDate) {
          startDate = new Date(customStartDate);
          endDate = new Date(customEndDate);
        } else {
          startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        }
        break;
      default:
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    }

    const filtered = transactions.filter((transaction) => {
      const transactionDate = new Date(transaction.date);
      return transactionDate >= startDate && transactionDate <= endDate;
    });

    // Group by date
    const grouped = filtered.reduce(
      (groups, transaction) => {
        const date = new Date(transaction.date).toDateString();
        if (!groups[date]) {
          groups[date] = [];
        }
        groups[date].push(transaction);
        return groups;
      },
      {} as Record<string, Transaction[]>,
    );

    // Sort by date and flatten
    const sortedDates = Object.keys(grouped).sort(
      (a, b) => new Date(b).getTime() - new Date(a).getTime(),
    );

    const result: Transaction[] = [];
    sortedDates.forEach((date) => {
      result.push(
        ...grouped[date].sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
        ),
      );
    });

    setFilteredTransactions(result);
  }, [transactions, filterType, customStartDate, customEndDate]);

  const getFilterLabel = () => {
    switch (filterType) {
      case 'day':
        return 'Today';
      case 'week':
        return 'This Week';
      case 'month':
        return 'This Month';
      case 'custom':
        return 'Custom Range';
      default:
        return 'This Month';
    }
  };

  const getTotalAmount = () => {
    return filteredTransactions.reduce((sum, transaction) => {
      return transaction.type === 'income'
        ? sum + transaction.amount
        : sum - transaction.amount;
    }, 0);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  const groupTransactionsByDate = () => {
    const groups: Record<string, Transaction[]> = {};
    filteredTransactions.forEach((transaction) => {
      const date = new Date(transaction.date).toDateString();
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(transaction);
    });
    return groups;
  };

  const groupedTransactions = groupTransactionsByDate();

  return (
    <view className="TransactionsPage">
      <scroll-view className="ScrollContainer" scroll-orientation="vertical">
        {/* Header */}
        <view className="PageHeader">
          <text className="PageTitle">Transactions</text>
          <text className="PageSubtitle">
            View and filter your transaction history
          </text>
        </view>

        {/* Filter Controls */}
        <view className="FilterSection">
          <view className="FilterButtons">
            <view
              className={`FilterButton ${filterType === 'day' ? 'active' : ''}`}
              bindtap={() => setFilterType('day')}
            >
              <text className="FilterButtonText">Day</text>
            </view>
            <view
              className={`FilterButton ${filterType === 'week' ? 'active' : ''}`}
              bindtap={() => setFilterType('week')}
            >
              <text className="FilterButtonText">Week</text>
            </view>
            <view
              className={`FilterButton ${filterType === 'month' ? 'active' : ''}`}
              bindtap={() => setFilterType('month')}
            >
              <text className="FilterButtonText">Month</text>
            </view>
            <view
              className={`FilterButton ${filterType === 'custom' ? 'active' : ''}`}
              bindtap={() => setFilterType('custom')}
            >
              <text className="FilterButtonText">Custom</text>
            </view>
          </view>

          {filterType === 'custom' && (
            <view className="CustomDateInputs">
              <view className="FormGroup">
                <text className="FormLabel">Start Date</text>
                <input
                  className="FormInput"
                  type="text"
                  placeholder="YYYY-MM-DD"
                  bindinput={(e) => setCustomStartDate(e.detail.value)}
                />
              </view>
              <view className="FormGroup">
                <text className="FormLabel">End Date</text>
                <input
                  className="FormInput"
                  type="text"
                  placeholder="YYYY-MM-DD"
                  bindinput={(e) => setCustomEndDate(e.detail.value)}
                />
              </view>
            </view>
          )}
        </view>

        {/* Summary */}
        <view className="TransactionSummary">
          <view className="SummaryCard">
            <text className="SummaryLabel">{getFilterLabel()}</text>
            <text className="SummaryAmount">
              {filteredTransactions.length} transactions
            </text>
          </view>
          <view className="SummaryCard">
            <text className="SummaryLabel">Net Amount</text>
            <text
              className={`SummaryAmount ${getTotalAmount() >= 0 ? 'positive' : 'negative'}`}
            >
              {getTotalAmount() >= 0 ? '+' : ''}$
              {Math.abs(getTotalAmount()).toFixed(2)}
            </text>
          </view>
        </view>

        {/* Transactions List */}
        <view className="TransactionsSection">
          <text className="SectionTitle">Transaction History</text>
          {Object.keys(groupedTransactions).length === 0 ? (
            <view className="EmptyState">
              <text className="EmptyStateText">No transactions found</text>
              <text className="EmptyStateSubtext">
                Try adjusting your filter or add some transactions
              </text>
            </view>
          ) : (
            <view className="TransactionGroups">
              {Object.entries(groupedTransactions).map(
                ([date, dayTransactions]) => (
                  <view key={date} className="TransactionGroup">
                    <view className="TransactionGroupHeader">
                      <text className="TransactionGroupDate">
                        {formatDate(date)}
                      </text>
                      <text className="TransactionGroupCount">
                        {dayTransactions.length} transaction
                        {dayTransactions.length !== 1 ? 's' : ''}
                      </text>
                    </view>
                    <view className="TransactionList">
                      {dayTransactions.map((transaction, index) => (
                        <view
                          key={`${transaction.id}-${index}`}
                          className="TransactionItem"
                        >
                          <view className="TransactionInfo">
                            <text className="TransactionDescription">
                              {transaction.description}
                            </text>
                            <text className="TransactionCategory">
                              {transaction.category} • {transaction.wallet}
                            </text>
                          </view>
                          <text
                            className={`TransactionAmount ${transaction.type === 'income' ? 'positive' : 'negative'}`}
                          >
                            {transaction.type === 'income' ? '+' : '-'}$
                            {transaction.amount.toFixed(2)}
                          </text>
                        </view>
                      ))}
                    </view>
                  </view>
                ),
              )}
            </view>
          )}
        </view>
      </scroll-view>
    </view>
  );
}
