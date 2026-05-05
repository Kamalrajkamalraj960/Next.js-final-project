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
import { Download } from "lucide-react";
import { motion } from "framer-motion";

export default function ReportsPage() {
  const [expenses, setExpenses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ FETCH DATA
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/expenses");
        if (res.ok) {
          const data = await res.json();
          setExpenses(data);
        }
      } catch (err) {
        console.error("Failed to fetch expenses", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // ✅ CALCULATIONS
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  const categoryMap: Record<string, number> = {};
  expenses.forEach((e) => {
    categoryMap[e.category] = (categoryMap[e.category] || 0) + e.amount;
  });

  const categoryData = Object.entries(categoryMap);

  // ✅ EXPORT CSV
  const handleExport = () => {
    if (!expenses.length) {
      alert("No data to export");
      return;
    }

    const csv = [
      ["Title", "Amount", "Category", "Date", "Payment Method"],
      ...expenses.map((e) => [
        e.title,
        e.amount,
        e.category,
        new Date(e.date).toLocaleDateString(),
        e.paymentMethod,
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "report.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    window.URL.revokeObjectURL(url);
  };

  // ✅ TAX ESTIMATE (simple logic)
  const taxDeduction = expenses
    .filter((e) =>
      ["Medical", "Insurance"].includes(e.category)
    )
    .reduce((sum, e) => sum + e.amount, 0);

  if (loading) {
    return <div className="p-6">Loading reports...</div>;
  }

  return (
    <div className="space-y-6 pb-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-center"
      >
        <div>
          <h2 className="text-3xl font-bold">Reports</h2>
          <p className="text-muted-foreground">
            Your financial insights
          </p>
        </div>

        <Button onClick={handleExport}>
          <Download className="mr-2 h-4 w-4" />
          Export CSV
        </Button>
      </motion.div>

      {/* ✅ TOTAL */}
      <Card>
        <CardHeader>
          <CardTitle>Total Spending</CardTitle>
        </CardHeader>
        <CardContent className="text-2xl font-bold">
          ₹{total.toFixed(2)}
        </CardContent>
      </Card>

      {/* ✅ CATEGORY BREAKDOWN */}
      <Card>
        <CardHeader>
          <CardTitle>Category Breakdown</CardTitle>
          <CardDescription>Where your money goes</CardDescription>
        </CardHeader>
        <CardContent>
          {categoryData.map(([cat, amount]) => (
            <div key={cat} className="flex justify-between py-1">
              <span>{cat}</span>
              <span>₹{amount.toFixed(2)}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* ✅ TAX */}
      <Card>
        <CardHeader>
          <CardTitle>Estimated Tax Deduction</CardTitle>
          <CardDescription>
            Based on Medical & Insurance expenses
          </CardDescription>
        </CardHeader>
        <CardContent className="text-xl font-semibold">
          ₹{taxDeduction.toFixed(2)}
        </CardContent>
      </Card>
    </div>
  );
}
