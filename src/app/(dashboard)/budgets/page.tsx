"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";

interface Budget {
  category: string;
  limit: number;
}

export default function BudgetsPage() {
  const [expenses, setExpenses] = useState<any[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ FETCH EXPENSES
  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const res = await fetch("/api/expenses");
        if (res.ok) {
          const data = await res.json();
          setExpenses(data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchExpenses();
  }, []);

  // ✅ ADD BUDGET (simple prompt for now)
  const handleAddBudget = () => {
    const category = prompt("Enter category");
    const limit = prompt("Enter budget amount");

    if (!category || !limit) return;

    setBudgets((prev) => [
      ...prev,
      { category, limit: Number(limit) },
    ]);
  };

  // ✅ CALCULATE SPENDING
  const getSpent = (category: string) => {
    return expenses
      .filter((e) => e.category === category)
      .reduce((sum, e) => sum + e.amount, 0);
  };

  if (loading) {
    return <div className="p-6">Loading budgets...</div>;
  }

  return (
    <div className="space-y-6 pb-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Budgets</h2>
          <p className="text-muted-foreground">
            Set spending limits and track your progress.
          </p>
        </div>

        <Button onClick={handleAddBudget}>
          <Plus className="mr-2 h-4 w-4" />
          Create Budget
        </Button>
      </motion.div>

      {/* ✅ BUDGET LIST */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid gap-6"
      >
        {budgets.length === 0 ? (
          <p className="text-muted-foreground text-center">
            No budgets created yet.
          </p>
        ) : (
          budgets.map((b, i) => {
            const spent = getSpent(b.category);
            const percent = Math.min((spent / b.limit) * 100, 100);

            return (
              <Card key={i} className="border-border/50 bg-background/50 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>{b.category}</CardTitle>
                      <CardDescription>
                        Budget tracking for {b.category}
                      </CardDescription>
                    </div>

                    <div className="text-right">
                      <p className="text-sm font-medium">
                        ₹{spent.toFixed(2)} / ₹{b.limit}
                      </p>
                      <p
                        className={`text-xs ${percent > 80 ? "text-red-500" : "text-muted-foreground"
                          }`}
                      >
                        {percent.toFixed(0)}% used
                      </p>
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <Progress
                    value={percent}
                    className={`h-2 ${percent > 80
                        ? "bg-red-100 [&>div]:bg-red-500"
                        : ""
                      }`}
                  />
                </CardContent>
              </Card>
            );
          })
        )}
      </motion.div>
    </div>
  );
}
