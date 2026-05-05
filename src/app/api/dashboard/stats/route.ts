import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import connectToDatabase from "@/lib/mongodb";
import Expense from "@/models/Expense";
import { startOfMonth, endOfMonth, subMonths, format } from "date-fns";

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();
    const userId = (session.user as any).id;

    const now = new Date();
    const startOfCurrentMonth = startOfMonth(now);
    const endOfCurrentMonth = endOfMonth(now);
    const startOfLastMonth = startOfMonth(subMonths(now, 1));
    const endOfLastMonth = endOfMonth(subMonths(now, 1));

    // Get all expenses for current month
    const currentMonthExpenses = await Expense.find({
      user: userId,
      date: { $gte: startOfCurrentMonth, $lte: endOfCurrentMonth },
    });

    // Get all expenses for last month (for comparison/burn rate)
    const lastMonthExpenses = await Expense.find({
      user: userId,
      date: { $gte: startOfLastMonth, $lte: endOfLastMonth },
    });

    // Total Expenses
    const totalExpenses = currentMonthExpenses.reduce((sum, exp) => sum + exp.amount, 0);
    const lastMonthTotal = lastMonthExpenses.reduce((sum, exp) => sum + exp.amount, 0);

    // Monthly Burn Rate (percentage change)
    let monthlyBurnRate = 0;
    if (lastMonthTotal > 0) {
      monthlyBurnRate = ((totalExpenses - lastMonthTotal) / lastMonthTotal) * 100;
    }

    // Largest Category
    const categoryTotals: Record<string, number> = {};
    currentMonthExpenses.forEach((exp) => {
      categoryTotals[exp.category] = (categoryTotals[exp.category] || 0) + exp.amount;
    });

    let largestCategory = "None";
    let maxCategoryAmount = 0;
    Object.entries(categoryTotals).forEach(([category, amount]) => {
      if (amount > maxCategoryAmount) {
        maxCategoryAmount = amount;
        largestCategory = category;
      }
    });

    // Average Daily Spend
    const daysInMonth = now.getDate(); // Days passed in current month
    const averageDailySpend = daysInMonth > 0 ? totalExpenses / daysInMonth : 0;

    // Recent Transactions
    const recentTransactions = await Expense.find({ user: userId })
      .sort({ date: -1 })
      .limit(5);

    // Expenses By Category for PieChart
    const expensesByCategory = Object.entries(categoryTotals).map(([name, value]) => ({
      name,
      value,
    }));

    // Spending Trend for AreaChart (Daily breakdown for current month)
    const dailyTotals: Record<string, number> = {};
    currentMonthExpenses.forEach((exp) => {
      const dateStr = format(new Date(exp.date), "MMM dd");
      dailyTotals[dateStr] = (dailyTotals[dateStr] || 0) + exp.amount;
    });

    const spendingTrend = Object.entries(dailyTotals)
      .map(([date, amount]) => ({ date, amount }))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    // Mock Budget & Savings Goal for now (could be stored in User model in a real app)
    const budgetRemaining = 5000 - totalExpenses;
    const savingsGoalProgress = 65;

    const stats = {
      totalExpenses,
      monthlyBurnRate,
      largestCategory,
      averageDailySpend,
      savingsGoalProgress,
      budgetRemaining,
      recentTransactions,
      expensesByCategory,
      spendingTrend,
    };

    return NextResponse.json(stats, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { message: "Failed to fetch stats", error: error.message },
      { status: 500 }
    );
  }
}
