import { useState, useEffect } from '@lynx-js/react';
import { storageService } from '../services/storage';
import { AddCardPage } from './AddCardPage';
import type { Card } from '../types';

export function CardsPage() {
  const [cards, setCards] = useState<Card[]>([]);
  const [showAddCard, setShowAddCard] = useState(false);

  useEffect(() => {
    setCards(storageService.getCards());
  }, []);

  const handleAddCard = () => {
    setCards(storageService.getCards());
    setShowAddCard(false);
  };

  if (showAddCard) {
    return <AddCardPage onBack={() => setShowAddCard(false)} />;
  }
  return (
    <view className="CardsPage">
      <scroll-view className="ScrollContainer" scroll-orientation="vertical">
        {/* Header */}
        <view className="PageHeader">
          <text className="PageTitle">Credit Cards</text>
          <text className="PageSubtitle">Manage your cards and payments</text>
        </view>

        {/* Add Card Button */}
        <view className="AddCardSection">
          <view className="AddCardButton" bindtap={() => setShowAddCard(true)}>
            <text className="AddCardButtonIcon">+</text>
            <text className="AddCardButtonText">Add New Card</text>
          </view>
        </view>

        {/* Cards List */}
        <view className="CardsList">
          {cards.map((card) => (
            <view key={card.id} className="CardItem">
              <view className="CardHeader">
                <view className="CardInfo">
                  <text className="CardName">{card.name}</text>
                  <text className="CardNumber">
                    **** **** **** {card.lastFour}
                  </text>
                </view>
                <view className="CardType">
                  <text className="CardTypeText">{card.type}</text>
                </view>
              </view>

              <view className="CardDetails">
                <view className="CardDetail">
                  <text className="CardDetailLabel">Credit Limit</text>
                  <text className="CardDetailValue">
                    ${card.creditLimit.toLocaleString()}
                  </text>
                </view>
                <view className="CardDetail">
                  <text className="CardDetailLabel">Available</text>
                  <text className="CardDetailValue Available">
                    ${card.available.toLocaleString()}
                  </text>
                </view>
                <view className="CardDetail">
                  <text className="CardDetailLabel">Due Date</text>
                  <text className="CardDetailValue DueDate">
                    {card.dueDate}
                  </text>
                </view>
                <view className="CardDetail">
                  <text className="CardDetailLabel">Used</text>
                  <text className="CardDetailValue">${card.used.toLocaleString()}</text>
                </view>
              </view>

              <view className="CardProgress">
                <view className="ProgressBar">
                  <view
                    className="ProgressFill"
                    style={{
                      width: `${(card.used / card.creditLimit) * 100}%`,
                    }}
                  />
                </view>
                <text className="ProgressText">
                  ${card.used.toLocaleString()} of $
                  {card.creditLimit.toLocaleString()} used
                </text>
              </view>
            </view>
          ))}
        </view>

        {/* Quick Actions */}
        <view className="QuickActions">
          <text className="SectionTitle">Quick Actions</text>
          <view className="ActionGrid">
            <view className="ActionButton">
              <text className="ActionIcon">💳</text>
              <text className="ActionText">Add Card</text>
            </view>
            <view className="ActionButton">
              <text className="ActionIcon">💸</text>
              <text className="ActionText">Make Payment</text>
            </view>
            <view className="ActionButton">
              <text className="ActionIcon">📊</text>
              <text className="ActionText">View Statement</text>
            </view>
            <view className="ActionButton">
              <text className="ActionIcon">⚙️</text>
              <text className="ActionText">Settings</text>
            </view>
          </view>
        </view>
      </scroll-view>
    </view>
  );
}
