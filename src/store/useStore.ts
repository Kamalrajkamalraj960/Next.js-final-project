import { create } from "zustand";
import { Expense, DashboardStats } from "@/types";

interface AppState {
  theme: "light" | "dark" | "system";
  setTheme: (theme: "light" | "dark" | "system") => void;

  expenses: Expense[];
  setExpenses: (expenses: Expense[]) => void;
  addExpense: (expense: Expense) => void;
  updateExpense: (id: string, expense: Partial<Expense>) => void;
  deleteExpense: (id: string) => void;

  dashboardStats: DashboardStats | null;
  setDashboardStats: (stats: DashboardStats) => void;

  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

export const useStore = create<AppState>((set) => ({
  theme: "system",
  setTheme: (theme) => set({ theme }),

  expenses: [],
  setExpenses: (expenses) => set({ expenses }),
  addExpense: (expense) => set((state) => ({ expenses: [expense, ...state.expenses] })),
  updateExpense: (id, updatedFields) =>
    set((state) => ({
      expenses: state.expenses.map((exp) =>
        exp._id === id ? { ...exp, ...updatedFields } : exp
      ),
    })),
  deleteExpense: (id) =>
    set((state) => ({
      expenses: state.expenses.filter((exp) => exp._id !== id),
    })),

  dashboardStats: null,
  setDashboardStats: (stats) => set({ dashboardStats: stats }),

  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),
}));
