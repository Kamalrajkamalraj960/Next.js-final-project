"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/store/useStore";
import { ExpenseList } from "@/components/expenses/ExpenseList";
import { Filters } from "@/components/expenses/Filters";
import { ExpenseForm } from "@/components/expenses/ExpenseForm";
import { Button } from "@/components/ui/button";
import { Plus, Download } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

export default function ExpensesPage() {
  const { expenses, setExpenses } = useStore();
  const [loading, setLoading] = useState(true);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [exporting, setExporting] = useState(false); // ✅ export state

  const fetchExpenses = async (searchQuery = "", categoryQuery = "all") => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.append("search", searchQuery);
      if (categoryQuery !== "all") params.append("category", categoryQuery);

      const res = await fetch(`/api/expenses?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setExpenses(data);
      }
    } catch (error) {
      console.error("Failed to fetch expenses", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses(search, category);
  }, [search, category, setExpenses]);

  const handleSearch = (value: string) => setSearch(value);
  const handleCategoryFilter = (value: string) => setCategory(value);

  // ✅ FINAL EXPORT FUNCTION
  const handleExport = async () => {
    if (exporting) return;

    setExporting(true);

    try {
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (category !== "all") params.append("category", category);

      const res = await fetch(`/api/expenses?${params.toString()}`);

      if (!res.ok) {
        alert("Failed to fetch expenses");
        return;
      }

      const data = await res.json();

      if (!data.length) {
        alert("No data to export");
        return;
      }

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
    } catch (error) {
      console.error(error);
      alert("Export failed");
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-6 pb-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Expenses</h2>
          <p className="text-muted-foreground">
            Manage your expenses and track your spending.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* ✅ FIXED EXPORT BUTTON */}
          <Button
            variant="outline"
            size="sm"
            onClick={handleExport}
            disabled={exporting}
          >
            <Download className="mr-2 h-4 w-4" />
            {exporting ? "Exporting..." : "Export CSV"}
          </Button>

          <Button size="sm" onClick={() => setIsAddOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Expense
          </Button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <Filters
          onSearch={handleSearch}
          onFilterCategory={handleCategoryFilter}
        />

        {loading ? (
          <div className="space-y-4">
            <Skeleton className="h-[400px] w-full" />
          </div>
        ) : (
          <ExpenseList expenses={expenses} />
        )}
      </motion.div>

      <ExpenseForm open={isAddOpen} onOpenChange={setIsAddOpen} />
    </div>
  );
}
