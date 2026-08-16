import { Transaction as ModelTransaction } from '../types/models';
import { Transaction as UITransaction } from '../types';

export function mapToUITransaction(tx: ModelTransaction): UITransaction {
  const dateObj = new Date(tx.date);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  
  let dateGroup: 'Today' | 'Yesterday' | 'Earlier' = 'Earlier';
  if (dateObj.toDateString() === today.toDateString()) {
    dateGroup = 'Today';
  } else if (dateObj.toDateString() === yesterday.toDateString()) {
    dateGroup = 'Yesterday';
  }

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const formattedDate = `${months[dateObj.getMonth()]} ${dateObj.getDate()}, ${dateObj.getFullYear()}`;
  
  const hours = String(dateObj.getHours()).padStart(2, '0');
  const minutes = String(dateObj.getMinutes()).padStart(2, '0');

  let icon = 'receipt';
  if (tx.category.toLowerCase().includes('food')) icon = 'restaurant';
  else if (tx.category.toLowerCase().includes('transport')) icon = 'directions_car';
  else if (tx.category.toLowerCase().includes('shop')) icon = 'shopping_bag';
  else if (tx.category.toLowerCase().includes('house')) icon = 'home';
  else if (tx.amount > 0) icon = 'payments';

  // Map category to restricted set if possible
  const validCategories = ['Food', 'Bills', 'Transport', 'Shopping', 'Housing', 'Dining Out', 'Income', 'Subscriptions'];
  let mappedCategory: any = 'Bills';
  validCategories.forEach(c => {
    if (c.toLowerCase() === tx.category.toLowerCase()) mappedCategory = c;
  });

  return {
    id: tx.id,
    title: tx.merchant,
    category: mappedCategory,
    categoryGroup: tx.category,
    amount: tx.amount,
    date: formattedDate,
    dateGroup,
    time: `${hours}:${minutes}`,
    status: 'Completed',
    icon
  };
}
