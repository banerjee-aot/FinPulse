export type UserRole = 'user' | 'client' | 'developer';
export type ThemeMode = 'light' | 'dark' | 'system';

export interface UserProfile {
  uniqueId: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  provider: 'demo' | 'google' | 'credentials';
  ukSortCode: string;
  ukAccountNumber: string;
  avatarInitials: string;
  createdAt: string;
}

export interface UkTransaction {
  id: string;
  merchant: string;
  category: 'Transport' | 'Groceries' | 'Utilities' | 'Dining' | 'Travel' | 'Investments' | 'Payroll' | 'Tax';
  amount: number;
  currency: 'GBP';
  status: 'Completed' | 'Pending' | 'Scheduled';
  date: string;
  reference: string;
  accountType: 'Personal' | 'Client Escrow';
  cardLast4?: string;
}

export interface LinkedCard {
  id: string;
  holderName: string;
  bankName: string;
  network: 'Visa' | 'Mastercard';
  pan: string;
  last4: string;
  cvv: string;
  expiry: string;
  balance: number;
  limit: number;
  variant: 'obsidian' | 'lime' | 'beige';
  frozen: boolean;
}

export interface BudgetCategory {
  id: string;
  category: string;
  spent: number;
  limit: number;
  color: string;
}

export interface SavingsPot {
  id: string;
  name: string;
  saved: number;
  target: number;
  rate: string;
}

export interface ClientPortfolio {
  id: string;
  name: string;
  aum: number;
  vatReserve: number;
  yieldRate: string;
  status: 'Active' | 'Review';
}

export interface QuickContact {
  id: string;
  name: string;
  initials: string;
  sortCode: string;
  accountNumber: string;
  bank: string;
}

export interface AppNotification {
  id: string;
  title: string;
  detail: string;
  time: string;
  unread: boolean;
}

export interface ReduxAuditEntry {
  id: string;
  type: string;
  timestamp: string;
  payloadPreview: string;
}
