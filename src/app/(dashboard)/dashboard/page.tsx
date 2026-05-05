"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/store/useStore";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { ExpenseChart } from "@/components/dashboard/ExpenseChart";
import { RecentTransactions } from "@/components/dashboard/RecentTransactions";
import { Button } from "@/components/ui/button";
import { Plus, Download } from "lucide-react";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { toast } from "sonner";

export default function DashboardPage() {
  const { dashboardStats, setDashboardStats, isLoading, setIsLoading } = useStore();
  const [exporting, setExporting] = useState(false); // ✅ loading state

  // ✅ FINAL EXPORT FUNCTION
  const handleExport = async () => {
    if (exporting) return;

    setExporting(true);

    try {
      const res = await fetch("/api/expenses");

      if (!res.ok) {
        toast.error("Failed to fetch expenses");
        return;
      }

      const data = await res.json();

      if (!data.length) {
        toast.error("No data to export");
        return;
      }

      // ✅ CSV SAFE FORMAT
      const escapeCSV = (value: any) =>
        `"${String(value).replace(/"/g, '""')}"`;

      const csv = [
        ["Title", "Amount", "Category", "Date", "Payment Method"],
        ...data.map((e: any) => [
          escapeCSV(e.title),
          e.amount,
          escapeCSV(e.category),
          new Date(e.date).toLocaleDateString(),
          escapeCSV(e.paymentMethod),
        ]),
      ]
        .map((row) => row.join(","))
        .join("\n");

      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = `expenses-${new Date().toISOString().split("T")[0]}.csv`;

      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      window.URL.revokeObjectURL(url);

      toast.success("Export successful");
    } catch (error) {
      console.error("Export error:", error);
      toast.error("Export failed");
    } finally {
      setExporting(false);
    }
  };

  useEffect(() => {
    const fetchStats = async () => {
      setIsLoading(true);
      try {
        const res = await fetch("/api/dashboard/stats");
        if (res.ok) {
          const data = await res.json();
          setDashboardStats(data);
        }
      } catch (error) {
        console.error("Failed to fetch dashboard stats", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, [setDashboardStats, setIsLoading]);

  if (isLoading || !dashboardStats) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Skeleton className="h-10 w-48" />
          <div className="flex gap-2">
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-10 w-32" />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <Skeleton className="col-span-4 h-[400px]" />
          <Skeleton className="col-span-3 h-[400px]" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
          <p className="text-muted-foreground">
            Here's an overview of your finances this month.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* ✅ FINAL EXPORT BUTTON */}
          <Button
            variant="outline"
            size="sm"
            onClick={handleExport}
            disabled={exporting}
          >
            <Download className="mr-2 h-4 w-4" />
            {exporting ? "Exporting..." : "Export"}
          </Button>

          <Link href="/expenses">
            <Button size="sm">
              <Plus className="mr-2 h-4 w-4" />
              Add Expense
            </Button>
          </Link>
        </div>
      </motion.div>

      <StatsCards stats={dashboardStats} />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <ExpenseChart stats={dashboardStats} />
        <RecentTransactions stats={dashboardStats} />
      </div>
    </div>
  );
}
