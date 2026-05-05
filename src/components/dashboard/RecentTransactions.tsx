"use client";

import { DashboardStats, Expense } from "@/types";
import { format } from "date-fns";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { motion } from "framer-motion";
import { ShoppingBag, Utensils, Home, Zap, Car, Plus } from "lucide-react";

interface RecentTransactionsProps {
  stats: DashboardStats;
}

const getCategoryIcon = (category: string) => {
  switch (category.toLowerCase()) {
    case "food":
    case "dining":
      return <Utensils className="h-4 w-4" />;
    case "housing":
    case "rent":
      return <Home className="h-4 w-4" />;
    case "utilities":
      return <Zap className="h-4 w-4" />;
    case "transportation":
      return <Car className="h-4 w-4" />;
    default:
      return <ShoppingBag className="h-4 w-4" />;
  }
};

export function RecentTransactions({ stats }: RecentTransactionsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.5 }}
      className="col-span-full lg:col-span-3"
    >
      <Card className="h-full border-border/50 bg-background/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>
            You made {stats.recentTransactions.length} transactions recently.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {stats.recentTransactions.map((expense: Expense, i) => (
              <div key={expense._id || i} className="flex items-center">
                <Avatar className="h-9 w-9 bg-primary/10">
                  <AvatarFallback className="text-primary bg-transparent">
                    {getCategoryIcon(expense.category)}
                  </AvatarFallback>
                </Avatar>
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">{expense.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {format(new Date(expense.date), "MMM dd, yyyy")} • {expense.paymentMethod}
                  </p>
                </div>
                <div className="ml-auto font-medium text-sm">
                  -₹{expense.amount.toFixed(2)}
                </div>
              </div>
            ))}
            
            {stats.recentTransactions.length === 0 && (
              <div className="text-center py-6 text-muted-foreground flex flex-col items-center">
                <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center mb-2">
                  <Plus className="h-5 w-5 text-muted-foreground" />
                </div>
                <p className="text-sm">No recent transactions</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
