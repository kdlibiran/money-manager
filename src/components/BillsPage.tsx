import { useState, useEffect } from '@lynx-js/react';
import { storageService } from '../services/storage';
import type { Bill } from '../types';

export function BillsPage() {
  const [bills, setBills] = useState<Bill[]>([]);

  useEffect(() => {
    setBills(storageService.getBills());
  }, []);
  const upcomingBills = bills.filter((bill) => {
    const dueDate = new Date(bill.dueDate);
    const today = new Date();
    const daysUntilDue = Math.ceil(
      (dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
    );
    return daysUntilDue <= 7 && daysUntilDue >= 0;
  });

  const overdueBills = bills.filter((bill) => {
    const dueDate = new Date(bill.dueDate);
    const today = new Date();
    return dueDate < today;
  });

  return (
    <view className="BillsPage">
      <scroll-view className="ScrollContainer" scroll-orientation="vertical">
        {/* Summary Cards */}
        <view className="BillsSummary">
          <view className="SummaryCard">
            <text className="SummaryLabel">Due This Week</text>
            <text className="SummaryAmount">{upcomingBills.length}</text>
          </view>
          <view className="SummaryCard">
            <text className="SummaryLabel">Overdue</text>
            <text className="SummaryAmount Overdue">{overdueBills.length}</text>
          </view>
          <view className="SummaryCard">
            <text className="SummaryLabel">Total Amount</text>
            <text className="SummaryAmount">
              $
              {bills
                .reduce((sum, bill) => sum + bill.amount, 0)
                .toLocaleString()}
            </text>
          </view>
        </view>

        {/* Overdue Bills */}
        {overdueBills.length > 0 && (
          <view className="BillsSection">
            <text className="SectionTitle Overdue">⚠️ Overdue Bills</text>
            <view className="BillsList">
              {overdueBills.map((bill) => (
                <view key={bill.id} className="BillItem Overdue">
                  <view className="BillHeader">
                    <view className="BillInfo">
                      <text className="BillName">{bill.name}</text>
                      <text className="BillProvider">{bill.provider}</text>
                    </view>
                    <text className="BillAmount">${bill.amount}</text>
                  </view>
                  <view className="BillDetails">
                    <text className="BillDueDate">Due: {bill.dueDate}</text>
                    <text className="BillStatus">Overdue</text>
                  </view>
                </view>
              ))}
            </view>
          </view>
        )}

        {/* Upcoming Bills */}
        <view className="BillsSection">
          <text className="SectionTitle">📅 Upcoming Bills</text>
          <view className="BillsList">
            {upcomingBills.map((bill) => (
              <view key={bill.id} className="BillItem Upcoming">
                <view className="BillHeader">
                  <view className="BillInfo">
                    <text className="BillName">{bill.name}</text>
                    <text className="BillProvider">{bill.provider}</text>
                  </view>
                  <text className="BillAmount">${bill.amount}</text>
                </view>
                <view className="BillDetails">
                  <text className="BillDueDate">Due: {bill.dueDate}</text>
                  <text className="BillStatus">Due Soon</text>
                </view>
              </view>
            ))}
          </view>
        </view>

        {/* All Bills */}
        <view className="BillsSection">
          <text className="SectionTitle">📄 All Bills</text>
          <view className="BillsList">
            {bills.map((bill) => (
              <view key={bill.id} className="BillItem">
                <view className="BillHeader">
                  <view className="BillInfo">
                    <text className="BillName">{bill.name}</text>
                    <text className="BillProvider">{bill.provider}</text>
                  </view>
                  <text className="BillAmount">${bill.amount}</text>
                </view>
                <view className="BillDetails">
                  <text className="BillDueDate">Due: {bill.dueDate}</text>
                  <text className="BillFrequency">{bill.frequency}</text>
                </view>
                {bill.cutoffDate && (
                  <view className="BillCutoff">
                    <text className="CutoffLabel">Cutoff Date:</text>
                    <text className="CutoffDate">{bill.cutoffDate}</text>
                  </view>
                )}
              </view>
            ))}
          </view>
        </view>

        {/* Quick Actions */}
        <view className="QuickActions">
          <text className="SectionTitle">Quick Actions</text>
          <view className="ActionGrid">
            <view className="ActionButton">
              <text className="ActionIcon">➕</text>
              <text className="ActionText">Add Bill</text>
            </view>
            <view className="ActionButton">
              <text className="ActionIcon">💸</text>
              <text className="ActionText">Pay Bill</text>
            </view>
            <view className="ActionButton">
              <text className="ActionIcon">🔄</text>
              <text className="ActionText">Auto Pay</text>
            </view>
            <view className="ActionButton">
              <text className="ActionIcon">📊</text>
              <text className="ActionText">History</text>
            </view>
          </view>
        </view>
      </scroll-view>
    </view>
  );
}
