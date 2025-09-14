import { useState, useEffect } from '@lynx-js/react';
import { storageService } from '../services/storage';
import type { Expense, QuickAddItem } from '../types';

export function AddExpensePage() {
  const [quickAddItems, setQuickAddItems] = useState<QuickAddItem[]>([]);
  const [showQuickAddForm, setShowQuickAddForm] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [showQuickAddCategoryDropdown, setShowQuickAddCategoryDropdown] =
    useState(false);
  const [formData, setFormData] = useState({
    amount: '',
    description: '',
    category: 'Food',
  });
  const [quickAddForm, setQuickAddForm] = useState({
    name: '',
    amount: '',
    category: 'Transportation',
    description: '',
  });

  useEffect(() => {
    const quickAddItems = storageService.getQuickAddItems();
    if (quickAddItems) {
      setQuickAddItems(quickAddItems);
    }
  }, []);

  const categories = [
    'Food',
    'Transportation',
    'Utilities',
    'Entertainment',
    'Shopping',
    'Healthcare',
  ];

  const handleQuickAdd = (item: QuickAddItem) => {
    const newExpense: Expense = {
      id: Date.now().toString(),
      amount: item.amount,
      category: item.category,
      description: item.description,
      date: new Date(),
      isQuickAdd: true,
    };
    storageService.addExpense(newExpense);
  };

  const handleSubmit = () => {
    if (!formData.amount || !formData.description) return;

    const newExpense: Expense = {
      id: Date.now().toString(),
      amount: parseFloat(formData.amount),
      category: formData.category,
      description: formData.description,
      date: new Date(),
    };
    storageService.addExpense(newExpense);

    // Reset form
    setFormData({ amount: '', description: '', category: 'Food' });
  };

  const handleQuickAddSubmit = () => {
    if (!quickAddForm.name || !quickAddForm.amount) return;

    const newQuickAddItem = {
      id: Date.now().toString(),
      name: quickAddForm.name,
      amount: parseFloat(quickAddForm.amount),
      category: quickAddForm.category,
      description: quickAddForm.description,
    };

    const updatedItems = [...quickAddItems, newQuickAddItem];
    setQuickAddItems(updatedItems);
    localStorage.setItem(
      'money_manager_quick_add_items',
      JSON.stringify(updatedItems),
    );

    // Reset form
    setQuickAddForm({
      name: '',
      amount: '',
      category: 'Transportation',
      description: '',
    });
    setShowQuickAddForm(false);
  };

  return (
    <view className="AddExpensePage">
      <scroll-view className="ScrollContainer" scroll-orientation="vertical">
        {/* Quick Add Section */}
        <view className="QuickAddSection">
          <text className="SectionTitle">Quick Add</text>
          <text className="SectionSubtitle">
            One-click expenses for common items
          </text>

          <view className="QuickAddGrid">
            {quickAddItems.map((item: QuickAddItem) => (
              <view
                key={item.id}
                className="QuickAddButton"
                bindtap={() => handleQuickAdd(item)}
              >
                <text className="QuickAddName">{item.name}</text>
                <text className="QuickAddAmount">
                  ${item.amount.toFixed(2)}
                </text>
              </view>
            ))}
          </view>

          <view
            className="AddQuickAddButton"
            bindtap={() => setShowQuickAddForm(!showQuickAddForm)}
          >
            <text className="AddQuickAddButtonText">
              {showQuickAddForm ? 'Cancel' : '+ Add to Quick Add'}
            </text>
          </view>

          {showQuickAddForm && (
            <view className="QuickAddForm">
              <text className="FormTitle">Add New Quick Add Item</text>
              <view>
                <view className="FormGroup">
                  <text className="FormLabel">Name</text>
                  <input
                    className="FormInput"
                    bindinput={(e) =>
                      setQuickAddForm({ ...quickAddForm, name: e.detail.value })
                    }
                    placeholder="e.g., Bus Fare"
                  />
                </view>

                <view className="FormGroup">
                  <text className="FormLabel">Amount</text>
                  <input
                    className="FormInput"
                    bindinput={(e) =>
                      setQuickAddForm({
                        ...quickAddForm,
                        amount: e.detail.value,
                      })
                    }
                    placeholder="0.00"
                    type="number"
                  />
                </view>

                <view className="FormGroup">
                  <text className="FormLabel">Category</text>
                  <view
                    className="FormSelect"
                    bindtap={() =>
                      setShowQuickAddCategoryDropdown(
                        !showQuickAddCategoryDropdown,
                      )
                    }
                  >
                    <text>{quickAddForm.category}</text>
                    {showQuickAddCategoryDropdown && (
                      <view className="DropdownList">
                        {categories.map((cat) => (
                          <view
                            key={cat}
                            className="DropdownItem"
                            bindtap={() => {
                              setQuickAddForm({
                                ...quickAddForm,
                                category: cat,
                              });
                              setShowQuickAddCategoryDropdown(false);
                            }}
                          >
                            <text>{cat}</text>
                          </view>
                        ))}
                      </view>
                    )}
                  </view>
                </view>

                <view className="FormGroup">
                  <text className="FormLabel">Description (optional)</text>
                  <input
                    className="FormInput"
                    bindinput={(e) =>
                      setQuickAddForm({
                        ...quickAddForm,
                        description: e.detail.value,
                      })
                    }
                    placeholder="Brief description"
                  />
                </view>

                <view className="SubmitButton" bindtap={handleQuickAddSubmit}>
                  <text className="SubmitButtonText">Add to Quick Add</text>
                </view>
              </view>
            </view>
          )}
        </view>

        {/* Manual Add Section */}
        <view className="ManualAddSection">
          <text className="SectionTitle">Add Custom Expense</text>

          <view>
            <view className="FormGroup">
              <text className="FormLabel">Amount</text>
              <input
                className="FormInput"
                bindinput={(e) =>
                  setFormData({ ...formData, amount: e.detail.value })
                }
                placeholder="0.00"
                type="number"
              />
            </view>

            <view className="FormGroup">
              <text className="FormLabel">Description</text>
              <input
                className="FormInput"
                bindinput={(e) =>
                  setFormData({ ...formData, description: e.detail.value })
                }
                placeholder="What did you spend on?"
              />
            </view>

            <view className="FormGroup">
              <text className="FormLabel">Category</text>
              <view
                className="FormSelect"
                bindtap={() => setShowCategoryDropdown(!showCategoryDropdown)}
              >
                <text>{formData.category}</text>
                {showCategoryDropdown && (
                  <view className="DropdownList">
                    {categories.map((cat) => (
                      <view
                        key={cat}
                        className="DropdownItem"
                        bindtap={() => {
                          setFormData({ ...formData, category: cat });
                          setShowCategoryDropdown(false);
                        }}
                      >
                        <text>{cat}</text>
                      </view>
                    ))}
                  </view>
                )}
              </view>
            </view>

            <view className="SubmitButton" bindtap={handleSubmit}>
              <text className="SubmitButtonText">Add Expense</text>
            </view>
          </view>
        </view>
      </scroll-view>
    </view>
  );
}
