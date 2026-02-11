export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  role: 'customer' | 'admin';
  balance: number;
  accountNumber: string;
  isBlocked: boolean;
  createdAt: string;
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'deposit' | 'transfer-sent' | 'transfer-received';
  amount: number;
  description: string;
  recipientId?: string;
  recipientName?: string;
  timestamp: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
}
