import { User, Transaction } from '@/types/banking';

const USERS_KEY = 'horizon_users';
const TRANSACTIONS_KEY = 'horizon_transactions';
const CURRENT_USER_KEY = 'horizon_current_user';

// Initialize with default admin account
export const initializeStorage = () => {
  if (!localStorage.getItem(USERS_KEY)) {
    const defaultAdmin: User = {
      id: 'admin-001',
      email: 'admin@horizon.com',
      password: 'admin123',
      name: 'System Administrator',
      role: 'admin',
      balance: 0,
      accountNumber: 'ADMIN000001',
      isBlocked: false,
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem(USERS_KEY, JSON.stringify([defaultAdmin]));
  }
  
  if (!localStorage.getItem(TRANSACTIONS_KEY)) {
    localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify([]));
  }
};

export const getUsers = (): User[] => {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
};

export const saveUsers = (users: User[]) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const getTransactions = (): Transaction[] => {
  const transactions = localStorage.getItem(TRANSACTIONS_KEY);
  return transactions ? JSON.parse(transactions) : [];
};

export const saveTransactions = (transactions: Transaction[]) => {
  localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));
};

export const getCurrentUser = (): User | null => {
  const user = localStorage.getItem(CURRENT_USER_KEY);
  return user ? JSON.parse(user) : null;
};

export const setCurrentUser = (user: User | null) => {
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
};

export const generateAccountNumber = (): string => {
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `HRZ${timestamp}${random}`;
};
