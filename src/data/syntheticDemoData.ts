import { Transaction, FinancialProfile } from '../types/models';

export const DEMO_USER_ID = 'demo_alex_morgan';

export const generateAlexMorganProfile = (): FinancialProfile => {
  return {
    userId: DEMO_USER_ID,
    name: 'Alex Morgan',
    hasCompletedOnboarding: true,
    monthlyIncome: 60000,
    incomeFrequency: 'monthly',
    currency: 'INR',
    fixedExpenses: 18000,
    desiredSavings: 10000,
    emergencyFund: 42500, // Used to simulate initial balance or saved amount conceptually
    debts: 5000,
    financialGoals: [
      {
        id: 'goal_1',
        name: 'Emergency Fund',
        targetAmount: 100000,
        currentAmount: 42500,
        deadline: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString(),
        category: 'savings'
      }
    ],
    riskPreference: 'medium'
  };
};

export const generateSyntheticTransactions = (userId: string = DEMO_USER_ID): Transaction[] => {
  const transactions: Transaction[] = [];
  const now = new Date();
  
  // Helper to get a date offset by days
  const getDate = (daysAgo: number) => {
    const d = new Date(now);
    d.setDate(d.getDate() - daysAgo);
    return d.toISOString();
  };

  // We will generate for current month and previous month
  const currentMonthDays = now.getDate();
  
  // Recurring Expenses (every 30 days roughly, so we place them in both months)
  const addRecurring = (daysAgoOffset: number) => {
    const offset = daysAgoOffset; // roughly puts it in last month or this month
    transactions.push(
      { id: `tx_rent_${offset}`, userId, amount: -15000, currency: 'INR', category: 'Housing', subcategory: 'Rent', merchant: 'Landlord', date: getDate(offset + 0), paymentMethod: 'Bank Transfer', needWant: 'need', notes: 'Monthly Rent', source: 'manual', confidence: 1, recurring: true, isDuplicateFlag: false, createdAt: getDate(offset), updatedAt: getDate(offset) },
      { id: `tx_emi_${offset}`, userId, amount: -5000, currency: 'INR', category: 'Debt', subcategory: 'Loan EMI', merchant: 'HDFC Bank', date: getDate(offset + 1), paymentMethod: 'Bank Transfer', needWant: 'need', notes: 'Car EMI', source: 'manual', confidence: 1, recurring: true, isDuplicateFlag: false, createdAt: getDate(offset), updatedAt: getDate(offset) },
      { id: `tx_net_${offset}`, userId, amount: -999, currency: 'INR', category: 'Bills', subcategory: 'Internet', merchant: 'Airtel Broadband', date: getDate(offset + 3), paymentMethod: 'Credit Card', needWant: 'need', notes: '', source: 'manual', confidence: 1, recurring: true, isDuplicateFlag: false, createdAt: getDate(offset), updatedAt: getDate(offset) },
      { id: `tx_mob_${offset}`, userId, amount: -599, currency: 'INR', category: 'Bills', subcategory: 'Mobile', merchant: 'Jio', date: getDate(offset + 5), paymentMethod: 'Credit Card', needWant: 'need', notes: '', source: 'manual', confidence: 1, recurring: true, isDuplicateFlag: false, createdAt: getDate(offset), updatedAt: getDate(offset) },
      { id: `tx_nfx_${offset}`, userId, amount: -649, currency: 'INR', category: 'Entertainment', subcategory: 'Streaming', merchant: 'Netflix', date: getDate(offset + 7), paymentMethod: 'Credit Card', needWant: 'want', notes: '', source: 'manual', confidence: 1, recurring: true, isDuplicateFlag: false, createdAt: getDate(offset), updatedAt: getDate(offset) },
      { id: `tx_spt_${offset}`, userId, amount: -119, currency: 'INR', category: 'Entertainment', subcategory: 'Streaming', merchant: 'Spotify', date: getDate(offset + 10), paymentMethod: 'Credit Card', needWant: 'want', notes: '', source: 'manual', confidence: 1, recurring: true, isDuplicateFlag: false, createdAt: getDate(offset), updatedAt: getDate(offset) }
    );
  };

  // Add Income
  transactions.push(
    { id: `tx_inc_1`, userId, amount: 60000, currency: 'INR', category: 'Income', subcategory: 'Salary', merchant: 'Tech Corp India', date: getDate(currentMonthDays > 1 ? currentMonthDays - 1 : 0), paymentMethod: 'Bank Transfer', needWant: 'need', notes: 'Salary', source: 'manual', confidence: 1, recurring: true, isDuplicateFlag: false, createdAt: getDate(currentMonthDays), updatedAt: getDate(currentMonthDays) },
    { id: `tx_inc_2`, userId, amount: 60000, currency: 'INR', category: 'Income', subcategory: 'Salary', merchant: 'Tech Corp India', date: getDate(currentMonthDays + 28), paymentMethod: 'Bank Transfer', needWant: 'need', notes: 'Salary', source: 'manual', confidence: 1, recurring: true, isDuplicateFlag: false, createdAt: getDate(currentMonthDays + 28), updatedAt: getDate(currentMonthDays + 28) }
  );

  // Add recurring for current month and last month
  addRecurring(currentMonthDays > 5 ? 5 : 0); // this month
  addRecurring(currentMonthDays + 30); // last month

  // Discretionary Expenses (Current Month)
  const currentDiscretionary = [
    { merchant: 'Swiggy', amount: -420, category: 'Food' },
    { merchant: 'Uber', amount: -280, category: 'Transport' },
    { merchant: 'Amazon', amount: -1299, category: 'Shopping' },
    { merchant: 'Local Grocery', amount: -850, category: 'Food' },
    { merchant: 'Zomato', amount: -650, category: 'Food' },
    { merchant: 'Electricity Board', amount: -1450, category: 'Bills' },
    { merchant: 'Flipkart', amount: -3200, category: 'Shopping' },
    { merchant: 'Apollo Pharmacy', amount: -450, category: 'Healthcare' },
    { merchant: 'Uber', amount: -350, category: 'Transport' },
    { merchant: 'PVR Cinemas', amount: -800, category: 'Entertainment' }
  ];

  currentDiscretionary.forEach((item, index) => {
    // Spread them out over the current month
    const daysAgo = Math.max(0, currentMonthDays - 2 - index * 2);
    transactions.push({
      id: `tx_disc_c_${index}`, userId, amount: item.amount, currency: 'INR', category: item.category, subcategory: 'General', merchant: item.merchant, date: getDate(daysAgo), paymentMethod: 'UPI', needWant: 'unknown', notes: '', source: 'manual', confidence: 1, recurring: false, isDuplicateFlag: false, createdAt: getDate(daysAgo), updatedAt: getDate(daysAgo)
    });
  });

  // Discretionary Expenses (Previous Month - slightly higher spending to show trend improvement)
  const pastDiscretionary = [
    { merchant: 'Swiggy', amount: -550, category: 'Food' },
    { merchant: 'Uber', amount: -400, category: 'Transport' },
    { merchant: 'Amazon', amount: -4500, category: 'Shopping' },
    { merchant: 'Local Grocery', amount: -1200, category: 'Food' },
    { merchant: 'Zomato', amount: -800, category: 'Food' },
    { merchant: 'Electricity Board', amount: -1600, category: 'Bills' },
    { merchant: 'Myntra', amount: -2100, category: 'Shopping' },
    { merchant: 'Apollo Pharmacy', amount: -300, category: 'Healthcare' },
    { merchant: 'Uber', amount: -500, category: 'Transport' },
    { merchant: 'BookMyShow', amount: -1200, category: 'Entertainment' },
    { merchant: 'Starbucks', amount: -850, category: 'Food' },
  ];

  pastDiscretionary.forEach((item, index) => {
    const daysAgo = currentMonthDays + 5 + index * 2;
    transactions.push({
      id: `tx_disc_p_${index}`, userId, amount: item.amount, currency: 'INR', category: item.category, subcategory: 'General', merchant: item.merchant, date: getDate(daysAgo), paymentMethod: 'UPI', needWant: 'unknown', notes: '', source: 'manual', confidence: 1, recurring: false, isDuplicateFlag: false, createdAt: getDate(daysAgo), updatedAt: getDate(daysAgo)
    });
  });

  // Sort descending by date
  transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return transactions;
};
