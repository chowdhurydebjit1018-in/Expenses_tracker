import React, { useState } from 'react';
import { Transaction } from '../types';

interface ActivityViewProps {
  transactions: Transaction[];
  isPrivacyLocked: boolean;
  initialCategory?: string;
}

export const ActivityView: React.FC<ActivityViewProps> = ({
  transactions,
  isPrivacyLocked,
  initialCategory = 'All'
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [visibleCount, setVisibleCount] = useState<number>(6);

  const categories = [
    { name: 'All', icon: '' },
    { name: 'Food', icon: 'restaurant' },
    { name: 'Bills', icon: 'receipt' },
    { name: 'Transport', icon: 'directions_car' },
    { name: 'Shopping', icon: 'shopping_bag' },
    { name: 'Dining Out', icon: 'utensils' },
    { name: 'Income', icon: 'payments' }
  ];

  // Filter transactions
  const filtered = transactions.filter((t) => {
    const matchesSearch =
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.categoryGroup.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' ||
      t.category.toLowerCase() === selectedCategory.toLowerCase() ||
      t.categoryGroup.toLowerCase().includes(selectedCategory.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  const displayedTransactions = filtered.slice(0, visibleCount);

  // Group by dateGroup
  const todayItems = displayedTransactions.filter((t) => t.dateGroup === 'Today');
  const yesterdayItems = displayedTransactions.filter((t) => t.dateGroup === 'Yesterday');
  const earlierItems = displayedTransactions.filter((t) => t.dateGroup === 'Earlier');

  return (
    <main className="flex-grow w-full max-w-7xl mx-auto px-4 md:px-12 py-6 md:py-8 flex flex-col gap-6 pb-32">
      {/* Header & Controls */}
      <section className="flex flex-col gap-4">
        <div>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-[28px] md:text-[32px] font-semibold text-[#000000]">
            Transaction History
          </h2>
          <p className="font-body-md text-[#45464d] mt-1">
            Review your recent account activity.
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center w-full">
          <div className="relative w-full md:w-96">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#76777d]">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search transactions..."
              className="w-full h-12 pl-10 pr-4 rounded-lg border border-[#c6c6cd] bg-[#ffffff] focus:border-[#000000] focus:ring-1 focus:ring-[#000000] font-body-sm text-[#191c1e] placeholder:text-[#76777d] transition-colors outline-none shadow-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#76777d] hover:text-[#000000]"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            )}
          </div>

          {/* Filter Chips */}
          <div className="flex overflow-x-auto w-full gap-2 pb-2 md:pb-0 no-scrollbar">
            {categories.map((cat) => {
              const isActive = selectedCategory.toLowerCase() === cat.name.toLowerCase();
              return (
                <button
                  key={cat.name}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`shrink-0 h-10 px-4 rounded-full font-label-md text-[12px] transition-colors flex items-center gap-2 border cursor-pointer ${
                    isActive
                      ? 'bg-[#e6e8ea] text-[#000000] font-bold border-[#76777d]'
                      : 'bg-[#ffffff] text-[#45464d] border-[#c6c6cd]/50 hover:bg-[#e0e3e5]'
                  }`}
                >
                  {cat.icon && (
                    <span className="material-symbols-outlined text-[16px]">
                      {cat.icon}
                    </span>
                  )}
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Transaction List Layout */}
      <section className="bg-[#ffffff] rounded-xl shadow-level-1 border border-[#c6c6cd]/20 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-12 text-center text-[#45464d]">
            <span className="material-symbols-outlined text-[48px] text-[#76777d] mb-2">
              search_off
            </span>
            <p className="font-body-md font-semibold text-[#000000]">No transactions found</p>
            <p className="font-body-sm text-[#76777d] mt-1">Try clearing your search query or changing filters.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="mt-4 px-4 py-2 bg-[#eceef0] hover:bg-[#e0e3e5] rounded-lg font-label-md text-[12px] font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            {/* Date Group: Today */}
            {todayItems.length > 0 && (
              <div className="p-4 md:p-6 border-b border-[#c6c6cd]/30">
                <h3 className="font-headline-sm text-[20px] font-semibold text-[#000000] mb-4 flex items-center gap-2">
                  Today
                  <span className="font-body-sm text-[14px] text-[#45464d] font-normal ml-auto">
                    Oct 26, 2023
                  </span>
                </h3>
                <div className="flex flex-col">
                  {todayItems.map((item) => (
                    <TransactionRow
                      key={item.id}
                      item={item}
                      isPrivacyLocked={isPrivacyLocked}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Date Group: Yesterday */}
            {yesterdayItems.length > 0 && (
              <div className="p-4 md:p-6 border-b border-[#c6c6cd]/30 bg-[#f7f9fb]/50">
                <h3 className="font-headline-sm text-[20px] font-semibold text-[#000000] mb-4 flex items-center gap-2">
                  Yesterday
                  <span className="font-body-sm text-[14px] text-[#45464d] font-normal ml-auto">
                    Oct 25, 2023
                  </span>
                </h3>
                <div className="flex flex-col">
                  {yesterdayItems.map((item) => (
                    <TransactionRow
                      key={item.id}
                      item={item}
                      isPrivacyLocked={isPrivacyLocked}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Date Group: Earlier */}
            {earlierItems.length > 0 && (
              <div className="p-4 md:p-6 border-b border-[#c6c6cd]/30">
                <h3 className="font-headline-sm text-[20px] font-semibold text-[#000000] mb-4 flex items-center gap-2">
                  Earlier
                  <span className="font-body-sm text-[14px] text-[#45464d] font-normal ml-auto">
                    October 2023
                  </span>
                </h3>
                <div className="flex flex-col">
                  {earlierItems.map((item) => (
                    <TransactionRow
                      key={item.id}
                      item={item}
                      isPrivacyLocked={isPrivacyLocked}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Load More Button */}
            {visibleCount < filtered.length && (
              <div className="p-4 flex justify-center bg-[#ffffff]">
                <button
                  onClick={() => setVisibleCount((prev) => prev + 5)}
                  className="font-label-md text-[12px] text-[#000000] hover:bg-[#eceef0] px-6 py-2 rounded-full transition-colors cursor-pointer font-semibold"
                >
                  Load More ({filtered.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
};

interface TransactionRowProps {
  item: Transaction;
  isPrivacyLocked: boolean;
}

const TransactionRow: React.FC<TransactionRowProps> = ({ item, isPrivacyLocked }) => {
  const isPositive = item.amount > 0;

  return (
    <div className="flex items-center justify-between py-3 hover:bg-[#f7f9fb] rounded-lg px-2 -mx-2 transition-colors cursor-pointer group border-b border-[#c6c6cd]/10 last:border-0">
      <div className="flex items-center gap-4">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center ${
            isPositive
              ? 'bg-[#6cf8bb]/30 text-[#00714d]'
              : 'bg-[#eceef0] text-[#45464d] group-hover:bg-[#131b2e]/10 group-hover:text-[#000000]'
          } transition-colors`}
        >
          <span className="material-symbols-outlined text-[20px]">
            {item.icon}
          </span>
        </div>
        <div>
          <p className="font-body-md text-[16px] font-medium text-[#191c1e]">
            {item.title}
          </p>
          <p className="font-body-sm text-[14px] text-[#45464d] flex items-center gap-1">
            {item.categoryGroup} • {item.time}
          </p>
        </div>
      </div>

      <div className="text-right">
        <p
          className={`font-body-md text-[16px] font-semibold ${
            isPositive ? 'text-[#006c49]' : 'text-[#191c1e]'
          }`}
        >
          {isPrivacyLocked
            ? '••••'
            : `${isPositive ? '+' : '-'}$${Math.abs(item.amount).toLocaleString('en-US', {
                minimumFractionDigits: 2
              })}`}
        </p>
        <p
          className={`font-body-sm text-[12px] ${
            item.status === 'Pending' ? 'text-[#ba1a1a] font-medium' : 'text-[#45464d]'
          }`}
        >
          {item.status}
        </p>
      </div>
    </div>
  );
};
