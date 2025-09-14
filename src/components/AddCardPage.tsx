import { useState } from '@lynx-js/react';
import { storageService } from '../services/storage';
import { FormField } from './ui/FormField';
import type { Card } from '../types';

interface AddCardPageProps {
  onBack: () => void;
}

export function AddCardPage({ onBack }: AddCardPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    lastFour: '',
    type: 'Credit',
    creditLimit: '',
    available: '',
    used: '',
    dueDate: '',
  });

  const handleSubmit = () => {
    if (!formData.name || !formData.lastFour || !formData.creditLimit) return;

    const newCard: Card = {
      id: Date.now().toString(),
      name: formData.name,
      lastFour: formData.lastFour,
      type: formData.type,
      creditLimit: parseFloat(formData.creditLimit),
      available: parseFloat(formData.available) || 0,
      used: parseFloat(formData.used) || 0,
      dueDate: formData.dueDate,
    };

    storageService.addCard(newCard);
    onBack();
  };

  return (
    <view className="AddCardPage">
      <scroll-view className="ScrollContainer" scroll-orientation="vertical">
        <view className="PageHeader">
          <text className="PageTitle">Add Credit Card</text>
          <text className="PageSubtitle">Add a new credit card to track</text>
        </view>

        <view className="FormSection">
          <FormField
            label="Card Name"
            value={formData.name}
            onChange={(value) => setFormData({ ...formData, name: value })}
            placeholder="e.g., Chase Sapphire"
            required
          />

          <FormField
            label="Last 4 Digits"
            type="text"
            value={formData.lastFour}
            onChange={(value) => setFormData({ ...formData, lastFour: value })}
            placeholder="1234"
            required
          />

          <view className="FormGroup">
            <text className="FormLabel">Card Type</text>
            <view className="FormSelect">
              <view 
                className={`SelectOption ${formData.type === 'Credit' ? 'selected' : ''}`}
                bindtap={() => setFormData({ ...formData, type: 'Credit' })}
              >
                <text className="SelectOptionText">Credit Card</text>
              </view>
              <view 
                className={`SelectOption ${formData.type === 'Debit' ? 'selected' : ''}`}
                bindtap={() => setFormData({ ...formData, type: 'Debit' })}
              >
                <text className="SelectOptionText">Debit Card</text>
              </view>
              <view 
                className={`SelectOption ${formData.type === 'Prepaid' ? 'selected' : ''}`}
                bindtap={() => setFormData({ ...formData, type: 'Prepaid' })}
              >
                <text className="SelectOptionText">Prepaid Card</text>
              </view>
            </view>
          </view>

          <FormField
            label="Credit Limit"
            type="number"
            value={formData.creditLimit}
            onChange={(value) => setFormData({ ...formData, creditLimit: value })}
            placeholder="5000"
            required
          />

          <FormField
            label="Available Credit"
            type="number"
            value={formData.available}
            onChange={(value) => setFormData({ ...formData, available: value })}
            placeholder="4500"
          />

          <FormField
            label="Used Credit"
            type="number"
            value={formData.used}
            onChange={(value) => setFormData({ ...formData, used: value })}
            placeholder="500"
          />

          <FormField
            label="Due Date"
            type="text"
            value={formData.dueDate}
            onChange={(value) => setFormData({ ...formData, dueDate: value })}
            placeholder="15th of each month"
          />

          <view className="FormActions">
            <view className="Button ButtonSecondary" bindtap={onBack}>
              <text className="ButtonText">Cancel</text>
            </view>
            <view className="Button ButtonPrimary" bindtap={handleSubmit}>
              <text className="ButtonText">Add Card</text>
            </view>
          </view>
        </view>
      </scroll-view>
    </view>
  );
}
