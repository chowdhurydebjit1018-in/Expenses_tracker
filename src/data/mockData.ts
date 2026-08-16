import { Transaction, SubscriptionItem } from '../types';

export const initialTransactions: Transaction[] = [
  {
    id: 'tx-1',
    title: 'Whole Foods Market',
    category: 'Food',
    categoryGroup: 'Food & Groceries',
    amount: -142.50,
    date: 'Oct 26, 2023',
    dateGroup: 'Today',
    time: '14:32',
    status: 'Pending',
    icon: 'restaurant'
  },
  {
    id: 'tx-2',
    title: 'Uber Rides',
    category: 'Transport',
    categoryGroup: 'Transport',
    amount: -24.00,
    date: 'Oct 26, 2023',
    dateGroup: 'Today',
    time: '09:15',
    status: 'Completed',
    icon: 'directions_car'
  },
  {
    id: 'tx-3',
    title: 'Stripe Transfer',
    category: 'Income',
    categoryGroup: 'Income',
    amount: 3450.00,
    date: 'Oct 25, 2023',
    dateGroup: 'Yesterday',
    time: '16:00',
    status: 'Completed',
    icon: 'payments'
  },
  {
    id: 'tx-4',
    title: 'Comcast Internet',
    category: 'Bills',
    categoryGroup: 'Bills',
    amount: -89.99,
    date: 'Oct 25, 2023',
    dateGroup: 'Yesterday',
    time: '10:22',
    status: 'Completed',
    icon: 'receipt'
  },
  {
    id: 'tx-5',
    title: 'Mortgage Payment',
    category: 'Housing',
    categoryGroup: 'Housing',
    amount: -4200.00,
    date: 'Oct 24, 2023',
    dateGroup: 'Earlier',
    time: '08:00',
    status: 'Completed',
    icon: 'home'
  },
  {
    id: 'tx-6',
    title: 'Whole Foods Market',
    category: 'Food',
    categoryGroup: 'Groceries',
    amount: -342.50,
    date: 'Oct 24, 2023',
    dateGroup: 'Earlier',
    time: '17:45',
    status: 'Completed',
    icon: 'shopping_cart'
  },
  {
    id: 'tx-7',
    title: 'Le Bernardin',
    category: 'Dining Out',
    categoryGroup: 'Dining Out',
    amount: -480.00,
    date: 'Oct 24, 2023',
    dateGroup: 'Earlier',
    time: '20:15',
    status: 'Completed',
    icon: 'restaurant'
  },
  {
    id: 'tx-8',
    title: 'Delta Air Lines',
    category: 'Transport',
    categoryGroup: 'Transport',
    amount: -680.00,
    date: 'Oct 21, 2023',
    dateGroup: 'Earlier',
    time: '11:20',
    status: 'Completed',
    icon: 'flight_takeoff'
  },
  {
    id: 'tx-9',
    title: 'Target Superstore',
    category: 'Shopping',
    categoryGroup: 'Shopping',
    amount: -184.20,
    date: 'Oct 20, 2023',
    dateGroup: 'Earlier',
    time: '15:10',
    status: 'Completed',
    icon: 'shopping_bag'
  }
];

export const initialSubscriptions: SubscriptionItem[] = [
  {
    id: 'sub-1',
    name: 'HBO Max Premier',
    cost: 16.99,
    icon: 'tv',
    isUnused: true,
    status: 'active',
    lastUsed: '6 months ago'
  },
  {
    id: 'sub-2',
    name: 'Spotify Family Plan',
    cost: 11.99,
    icon: 'headphones',
    isUnused: true,
    status: 'active',
    lastUsed: '4 months ago'
  },
  {
    id: 'sub-3',
    name: 'Fitness Pro Plus',
    cost: 16.02,
    icon: 'fitness_center',
    isUnused: true,
    status: 'active',
    lastUsed: '5 months ago'
  },
  {
    id: 'sub-4',
    name: 'Bloomberg Terminal',
    cost: 120.00,
    icon: 'monitoring',
    isUnused: false,
    status: 'active',
    lastUsed: 'Today'
  },
  {
    id: 'sub-5',
    name: 'Cloud Infrastructure',
    cost: 45.00,
    icon: 'cloud',
    isUnused: false,
    status: 'active',
    lastUsed: 'Yesterday'
  }
];
