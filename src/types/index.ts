export interface Expense {
  _id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
  paymentMethod: string;
  notes?: string;
  tags?: string[];
  status: "completed" | "pending" | "cancelled";
  receiptUrl?: string;
}

export interface DashboardStats {
  totalExpenses: number;
  monthlyBurnRate: number;
  largestCategory: string;
  averageDailySpend: number;
  savingsGoalProgress: number;
  budgetRemaining: number;
  recentTransactions: Expense[];
  expensesByCategory: { name: string; value: number }[];
  spendingTrend: { date: string; amount: number }[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
}
