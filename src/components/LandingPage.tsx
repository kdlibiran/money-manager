import { CategoryCard } from './ui/CategoryCard';
import { StatCard } from './ui/StatCard';
import type { Stats, Expense, Category } from '../types';

interface LandingPageProps {
  expenses: Expense[];
}

export function LandingPage({ expenses }: LandingPageProps) {
  // Calculate stats
  const today = new Date();
  const startOfDay = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());
  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

  const stats: Stats = {
    daily: expenses
      .filter((expense) => expense.date >= startOfDay)
      .reduce((sum, expense) => sum + expense.amount, 0),
    weekly: expenses
      .filter((expense) => expense.date >= startOfWeek)
      .reduce((sum, expense) => sum + expense.amount, 0),
    monthly: expenses
      .filter((expense) => expense.date >= startOfMonth)
      .reduce((sum, expense) => sum + expense.amount, 0),
  };

  // Calculate categories from expenses
  const categories: Category[] = expenses.reduce((acc, expense) => {
    const existingCategory = acc.find((cat) => cat.name === expense.category);
    if (existingCategory) {
      existingCategory.total += expense.amount;
    } else {
      acc.push({
        id: expense.category.toLowerCase(),
        name: expense.category,
        icon: getCategoryIcon(expense.category),
        color: getCategoryColor(expense.category),
        total: expense.amount,
      });
    }
    return acc;
  }, [] as Category[]);

  // Helper functions for category icons and colors
  function getCategoryIcon(category: string): string {
    const iconMap: Record<string, string> = {
      Food: '🍔',
      Transportation: '🚗',
      Shopping: '🛍️',
      Entertainment: '🎬',
      Utilities: '⚡',
      Healthcare: '🏥',
      Education: '📚',
      Travel: '✈️',
      Other: '📦',
    };
    return iconMap[category] || '📦';
  }

  function getCategoryColor(category: string): string {
    const colorMap: Record<string, string> = {
      Food: '#FF6B6B',
      Transportation: '#4ECDC4',
      Shopping: '#45B7D1',
      Entertainment: '#96CEB4',
      Utilities: '#FFEAA7',
      Healthcare: '#DDA0DD',
      Education: '#98D8C8',
      Travel: '#F7DC6F',
      Other: '#BB8FCE',
    };
    return colorMap[category] || '#BB8FCE';
  }

  return (
    <view className="LandingPage">
      <scroll-view className="ScrollContainer" scroll-orientation="vertical">
        {/* Welcome Header */}
        <view className="WelcomeHeader">
          <view className="WelcomeContent">
            <text className="WelcomeText">Welcome back,</text>
            <text className="UserName">Kyle! 👋</text>
            <text className="WelcomeSubtext">
              Here's your financial overview
            </text>
          </view>
          <view className="ProfileIcon">
            <text className="ProfileEmoji">👤</text>
          </view>
        </view>

        {/* Stats Cards */}
        <view className="StatsContainer">
          <StatCard label="Today" value={`$${stats.daily.toFixed(2)}`} />
          <StatCard label="This Week" value={`$${stats.weekly.toFixed(2)}`} />
          <StatCard label="This Month" value={`$${stats.monthly.toFixed(2)}`} />
        </view>

        {/* Categories Section */}
        <view className="CategoriesSection">
          <text className="SectionTitle">Expenses by Category</text>
          {categories.length === 0 ? (
            <view className="EmptyState">
              <text className="EmptyStateText">No expenses yet</text>
              <text className="EmptyStateSubtext">
                Add your first expense to see categories
              </text>
            </view>
          ) : (
            <view className="CategoriesList">
              {categories.map((category) => (
                <CategoryCard
                  key={category.id}
                  name={category.name}
                  icon={category.icon}
                  amount={category.total}
                />
              ))}
            </view>
          )}
        </view>

        {/* Recent Expenses */}
        <view className="RecentExpensesSection">
          <text className="SectionTitle">Recent Expenses</text>
          {expenses.length === 0 ? (
            <view className="EmptyState">
              <text className="EmptyStateText">No expenses yet</text>
              <text className="EmptyStateSubtext">
                Add your first expense to get started
              </text>
            </view>
          ) : (
            <view className="ExpensesList">
              {expenses.slice(0, 5).map((expense) => (
                <view key={expense.id} className="ExpenseItem">
                  <view className="ExpenseInfo">
                    <text className="ExpenseDescription">
                      {expense.description}
                    </text>
                    <text className="ExpenseCategory">{expense.category}</text>
                  </view>
                  <text className="ExpenseAmount">
                    ${expense.amount.toFixed(2)}
                  </text>
                </view>
              ))}
            </view>
          )}
        </view>

        {/* Quick Actions */}
        <view className="QuickActions">
          <text className="SectionTitle">Quick Actions</text>
          <view className="ActionGrid">
            <view className="ActionButton">
              <text className="ActionIcon">💰</text>
              <text className="ActionText">Add Expense</text>
            </view>
            <view className="ActionButton">
              <text className="ActionIcon">💳</text>
              <text className="ActionText">View Cards</text>
            </view>
            <view className="ActionButton">
              <text className="ActionIcon">👛</text>
              <text className="ActionText">Check Wallet</text>
            </view>
            <view className="ActionButton">
              <text className="ActionIcon">📄</text>
              <text className="ActionText">Pay Bills</text>
            </view>
          </view>
        </view>

        {/* Monthly Summary */}
        <view className="MonthlySummary">
          <text className="SectionTitle">This Month</text>
          <view className="SummaryCards">
            <StatCard
              label="Total Spent"
              value={`$${stats.monthly.toFixed(2)}`}
            />
            <StatCard label="Transactions" value={expenses.length} />
            <StatCard label="Categories" value={categories.length} />
          </view>
        </view>
      </scroll-view>
    </view>
  );
}
