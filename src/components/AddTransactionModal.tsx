import React, { useState } from 'react';
import { Transaction } from '../types';

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTransaction: (transaction: Omit<Transaction, 'id'>) => void;
}

export const AddTransactionModal: React.FC<AddTransactionModalProps> = ({
  isOpen,
  onClose,
  onAddTransaction
}) => {
  const [type, setType] = useState<'expense' | 'income'>('expense');
  const [title, setTitle] = useState<string>('');
  const [amount, setAmount] = useState<string>('');
  const [category, setCategory] = useState<Transaction['category']>('Food');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !amount) return;

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) return;

    const isExpense = type === 'expense';
    const finalAmount = isExpense ? -parsedAmount : parsedAmount;

    const iconMap: Record<string, string> = {
      Food: 'restaurant',
      Bills: 'receipt',
      Transport: 'directions_car',
      Shopping: 'shopping_bag',
      Housing: 'home',
      'Dining Out': 'utensils',
      Income: 'payments',
      Subscriptions: 'tv'
    };

    onAddTransaction({
      title,
      category,
      categoryGroup: category === 'Food' ? 'Groceries' : category,
      amount: finalAmount,
      date: 'Oct 26, 2023',
      dateGroup: 'Today',
      time: 'Just now',
      status: 'Completed',
      icon: iconMap[category] || 'credit_card'
    });

    setTitle('');
    setAmount('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/50 p-4 backdrop-blur-xs animate-fadeIn">
      <div className="bg-[#ffffff] rounded-2xl w-full max-w-md p-6 shadow-level-2 border border-[#c6c6cd]">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-headline-sm text-[20px] font-semibold text-[#000000]">
            Record New Transaction
          </h3>
          <button
            onClick={onClose}
            className="text-[#76777d] hover:text-[#000000] p-1 rounded-full hover:bg-[#eceef0]"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Type Selector Toggle */}
          <div className="grid grid-cols-2 gap-2 bg-[#eceef0] p-1 rounded-lg">
            <button
              type="button"
              onClick={() => { setType('expense'); setCategory('Food'); }}
              className={`py-2 rounded-md font-label-md text-[12px] font-semibold transition-all ${
                type === 'expense'
                  ? 'bg-[#ffffff] text-[#ba1a1a] shadow-xs'
                  : 'text-[#45464d] hover:text-[#000000]'
              }`}
            >
              Expense (-)
            </button>
            <button
              type="button"
              onClick={() => { setType('income'); setCategory('Income'); }}
              className={`py-2 rounded-md font-label-md text-[12px] font-semibold transition-all ${
                type === 'income'
                  ? 'bg-[#ffffff] text-[#006c49] shadow-xs'
                  : 'text-[#45464d] hover:text-[#000000]'
              }`}
            >
              Income (+)
            </button>
          </div>

          <div>
            <label className="block font-body-sm font-semibold text-[#191c1e] mb-1">
              Description / Merchant
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={type === 'expense' ? 'e.g. Whole Foods Market' : 'e.g. Client Wire Transfer'}
              className="w-full bg-[#f7f9fb] border border-[#c6c6cd] rounded-lg p-3 font-body-sm text-[#000000] focus:ring-1 focus:ring-[#000000] outline-none"
            />
          </div>

          <div>
            <label className="block font-body-sm font-semibold text-[#191c1e] mb-1">
              Amount ($)
            </label>
            <input
              type="number"
              step="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full bg-[#f7f9fb] border border-[#c6c6cd] rounded-lg p-3 font-body-sm text-[#000000] focus:ring-1 focus:ring-[#000000] outline-none"
            />
          </div>

          <div>
            <label className="block font-body-sm font-semibold text-[#191c1e] mb-1">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as Transaction['category'])}
              className="w-full bg-[#f7f9fb] border border-[#c6c6cd] rounded-lg p-3 font-body-sm text-[#000000] focus:ring-1 focus:ring-[#000000] outline-none"
            >
              {type === 'expense' ? (
                <>
                  <option value="Food">Food & Groceries</option>
                  <option value="Dining Out">Dining Out</option>
                  <option value="Bills">Bills & Utilities</option>
                  <option value="Transport">Transport</option>
                  <option value="Shopping">Shopping</option>
                  <option value="Housing">Housing</option>
                  <option value="Subscriptions">Subscriptions</option>
                </>
              ) : (
                <option value="Income">Income / Transfer</option>
              )}
            </select>
          </div>

          <div className="pt-4 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 border border-[#c6c6cd] rounded-lg font-label-md text-[12px] font-semibold text-[#45464d] hover:bg-[#eceef0]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 bg-[#131b2e] hover:bg-[#000000] text-[#ffffff] rounded-lg font-label-md text-[12px] font-semibold transition-colors"
            >
              Save Transaction
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
