
export enum UserRole {
  OWNER = 'OWNER',
  MANAGER = 'MANAGER',
  STAFF = 'STAFF'
}

export interface User {
  id: string;
  email: string;
  businessName: string;
  role: UserRole;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  cost: number;
  stock: number;
  sku: string;
}

export interface Sale {
  id: string;
  date: string;
  customername: string;
  items: Array<{ productId: string; quantity: number; price: number }>;
  total: number;
  paymentmethod: 'CASH' | 'CARD' | 'TRANSFER';
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalspent: number;
}

export interface Expense {
  id: string;
  date: string;
  category: string;
  amount: number;
  description: string;
}

export interface MonthlySummary {
  month: string; // e.g., "2023-10"
  totalSales: number;
  totalExpenses: number;
  netProfit: number;
  salesCount: number;
}

export interface AppState {
  user: User | null;
  products: Product[];
  sales: Sale[];
  customers: Customer[];
  expenses: Expense[];
  isLoading: boolean;
}
