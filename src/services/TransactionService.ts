import { Transaction } from '../types/models';
import { StorageService } from './StorageService';
import { generateSyntheticTransactions } from '../data/syntheticDemoData';

export class TransactionService {
  private static TX_KEY = 'transactions_';

  static getTransactions(userId: string): Transaction[] {
    return StorageService.get<Transaction[]>(`${this.TX_KEY}${userId}`, []);
  }

  static injectDemoTransactions(userId: string): void {
    const transactions = generateSyntheticTransactions(userId);
    StorageService.set(`${this.TX_KEY}${userId}`, transactions);
  }

  static addTransaction(userId: string, tx: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt' | 'isDuplicateFlag' | 'recurring'>): Transaction {
    const transactions = this.getTransactions(userId);
    
    const newTx: Transaction = {
      ...tx,
      id: `tx-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDuplicateFlag: false,
      recurring: false // Default to false, can be updated by recurring detection
    };

    // Duplicate detection: same amount, same merchant, within same day
    const isDuplicate = transactions.some(existing => 
      existing.amount === newTx.amount &&
      existing.merchant.toLowerCase() === newTx.merchant.toLowerCase() &&
      existing.date.substring(0, 10) === newTx.date.substring(0, 10)
    );

    if (isDuplicate) {
      newTx.isDuplicateFlag = true;
    }

    transactions.push(newTx);
    // Sort descending by date
    transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    StorageService.set(`${this.TX_KEY}${userId}`, transactions);
    
    // Trigger recurring detection periodically or on new tx
    this.detectRecurring(userId);
    
    return newTx;
  }

  static updateTransaction(userId: string, txId: string, updates: Partial<Transaction>): Transaction | null {
    const transactions = this.getTransactions(userId);
    const index = transactions.findIndex(t => t.id === txId);
    if (index === -1) return null;

    transactions[index] = {
      ...transactions[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    StorageService.set(`${this.TX_KEY}${userId}`, transactions);
    return transactions[index];
  }

  static deleteTransaction(userId: string, txId: string): void {
    let transactions = this.getTransactions(userId);
    transactions = transactions.filter(t => t.id !== txId);
    StorageService.set(`${this.TX_KEY}${userId}`, transactions);
  }

  static detectRecurring(userId: string): void {
    const transactions = this.getTransactions(userId);
    if (transactions.length < 5) return; // Need some data

    // Group by merchant and amount (roughly)
    const grouped: Record<string, Transaction[]> = {};
    
    for (const tx of transactions) {
      if (tx.amount >= 0) continue; // Only expenses for now
      const key = `${tx.merchant.toLowerCase()}_${Math.round(tx.amount)}`;
      if (!grouped[key]) grouped[key] = [];
      grouped[key].push(tx);
    }

    let updated = false;

    for (const key in grouped) {
      const group = grouped[key];
      if (group.length >= 2) {
        // Sort by date ascending to calculate intervals
        group.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        
        let isRecurring = true;
        for (let i = 1; i < group.length; i++) {
          const diffTime = Math.abs(new Date(group[i].date).getTime() - new Date(group[i-1].date).getTime());
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
          // If roughly a month (25-35 days) or roughly a week (6-8 days)
          if (!((diffDays >= 25 && diffDays <= 35) || (diffDays >= 6 && diffDays <= 8))) {
            isRecurring = false;
            break;
          }
        }

        if (isRecurring) {
          for (const tx of group) {
            const index = transactions.findIndex(t => t.id === tx.id);
            if (index !== -1 && !transactions[index].recurring) {
              transactions[index].recurring = true;
              updated = true;
            }
          }
        }
      }
    }

    if (updated) {
      StorageService.set(`${this.TX_KEY}${userId}`, transactions);
    }
  }
}
