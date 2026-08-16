/**
 * A mock adapter acting as our Database.
 * It persists data to localStorage.
 */

export class StorageService {
  private static prefix = 'sovereign_financial_db_';

  static get<T>(key: string, defaultValue: T): T {
    try {
      const item = localStorage.getItem(this.prefix + key);
      if (item) {
        return JSON.parse(item) as T;
      }
    } catch (e) {
      console.error('Error reading from localStorage', e);
    }
    return defaultValue;
  }

  static set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(this.prefix + key, JSON.stringify(value));
    } catch (e) {
      console.error('Error writing to localStorage', e);
    }
  }

  static remove(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.warn(`StorageService: Error removing key ${key}`, e);
    }
  }

  static clearUserData(userId: string): void {
    try {
      const keysToRemove = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.includes(userId)) {
          keysToRemove.push(key);
        }
      }
      keysToRemove.forEach(key => localStorage.removeItem(key));
    } catch (e) {
      console.warn(`StorageService: Error clearing data for user ${userId}`, e);
    }
  }
}
