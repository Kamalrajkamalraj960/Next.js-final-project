"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DashboardStats } from "@/types";
import { ArrowDownIcon, ArrowUpIcon, CreditCard, DollarSign, TrendingUp, Wallet } from "lucide-react";
import { motion } from "framer-motion";

interface StatsCardsProps {
  stats: DashboardStats;
}

export function StatsCards({ stats }: StatsCardsProps) {
  const isBurnRatePositive = stats.monthlyBurnRate < 0;

  const cards = [
    {
      title: "Total Expenses",
      value: `₹${stats.totalExpenses.toLocaleString()}`,
      icon: DollarSign,
      description: "For the current month",
      trend: undefined,
    },
    {
      title: "Monthly Burn Rate",
      value: `${Math.abs(stats.monthlyBurnRate).toFixed(1)}%`,
      icon: TrendingUp,
      description: isBurnRatePositive ? "Less than last month" : "More than last month",
      trend: {
        value: stats.monthlyBurnRate,
        isPositive: isBurnRatePositive,
      },
    },
    {
      title: "Average Daily Spend",
      value: `₹${stats.averageDailySpend.toFixed(2)}`,
      icon: CreditCard,
      description: "Based on current month",
      trend: undefined,
    },
    {
      title: "Largest Category",
      value: stats.largestCategory,
      icon: Wallet,
      description: "Highest spending area",
      trend: undefined,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
        >
          <Card className="overflow-hidden border-border/50 bg-background/50 backdrop-blur-sm transition-all hover:shadow-md hover:border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.title}
              </CardTitle>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <card.icon className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{card.value}</div>
              <div className="flex items-center text-xs text-muted-foreground mt-1">
                {card.trend !== undefined && (
                  <span
                    className={`flex items-center mr-2 ${
                      card.trend.isPositive ? "text-emerald-500" : "text-destructive"
                    }`}
                  >
                    {card.trend.isPositive ? (
                      <ArrowDownIcon className="mr-1 h-3 w-3" />
                    ) : (
                      <ArrowUpIcon className="mr-1 h-3 w-3" />
                    )}
                    {Math.abs(card.trend.value).toFixed(1)}%
                  </span>
                )}
                {card.description}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
