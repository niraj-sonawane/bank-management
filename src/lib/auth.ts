import { User } from '@/types/banking';
import { getUsers, saveUsers, setCurrentUser, generateAccountNumber } from './storage';

export const loginUser = (email: string, password: string, role: 'customer' | 'admin'): User | null => {
  const users = getUsers();
  const user = users.find(
    u => u.email === email && u.password === password && u.role === role && !u.isBlocked
  );
  
  if (user) {
    setCurrentUser(user);
    return user;
  }
  
  return null;
};

export const signupUser = (email: string, password: string, name: string): User | null => {
  const users = getUsers();
  
  // Check if email already exists
  if (users.some(u => u.email === email)) {
    return null;
  }
  
  const newUser: User = {
    id: `user-${Date.now()}`,
    email,
    password,
    name,
    role: 'customer',
    balance: 0,
    accountNumber: generateAccountNumber(),
    isBlocked: false,
    createdAt: new Date().toISOString(),
  };
  
  users.push(newUser);
  saveUsers(users);
  setCurrentUser(newUser);
  
  return newUser;
};

export const logoutUser = () => {
  setCurrentUser(null);
};

export const updateUserBalance = (userId: string, newBalance: number) => {
  const users = getUsers();
  const userIndex = users.findIndex(u => u.id === userId);
  
  if (userIndex !== -1) {
    users[userIndex].balance = newBalance;
    saveUsers(users);
  }
};
