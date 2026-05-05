"use client";

import { useState } from "react";
import { useStore } from "@/store/useStore";
import { useSession } from "next-auth/react";
import { Expense } from "@/types";
import { format } from "date-fns";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, Edit, Trash2, Copy, FileText } from "lucide-react";
import { ExpenseForm } from "./ExpenseForm";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface ExpenseListProps {
  expenses: Expense[];
}

export function ExpenseList({ expenses }: ExpenseListProps) {
  const { deleteExpense } = useStore();
  const { data: session } = useSession();
  const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const handleEdit = (expense: Expense) => {
    setSelectedExpense(expense);
    setIsEditDialogOpen(true);
  };

  const handleDuplicate = async (expense: Expense) => {
    try {
      const res = await fetch("/api/expenses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: expense.title + " (Copy)",
          amount: expense.amount,
          category: expense.category,
          date: expense.date,
          paymentMethod: expense.paymentMethod,
          notes: expense.notes,
          status: expense.status,
        }),
      });

      const data = await res.json(); // 👈 IMPORTANT

      if (res.ok) {
        useStore.getState().addExpense(data); // 👈 update UI
        toast.success("Expense duplicated");
      } else {
        console.log(data); // 👈 debug
        toast.error(data.message || "Failed to duplicate");
      }
    } catch (error) {
      console.log(error);
      toast.error("Error duplicating expense");
    }
  };


  const handleDeleteConfirm = async () => {
    if (!selectedExpense) return;

    try {
      const res = await fetch(`/api/expenses/${selectedExpense._id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        deleteExpense(selectedExpense._id);
        toast.success("Expense deleted");
      } else {
        toast.error("Failed to delete expense");
      }
    } catch (error) {
      toast.error("An error occurred");
    } finally {
      setIsDeleteDialogOpen(false);
      setSelectedExpense(null);
    }
  };

  return (
    <>
      <div className="rounded-md border border-border/50 bg-background/50 backdrop-blur-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {expenses.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                  No expenses found.
                </TableCell>
              </TableRow>
            ) : (
              expenses.map((expense) => (
                <TableRow key={expense._id}>
                  <TableCell className="whitespace-nowrap">
                    {format(new Date(expense.date), "MMM dd, yyyy")}
                  </TableCell>
                  <TableCell>
                    <div className="font-medium">{expense.title}</div>
                    {expense.notes && (
                      <div className="text-xs text-muted-foreground truncate max-w-[200px]">
                        {expense.notes}
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="font-normal">
                      {expense.category}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {expense.paymentMethod}
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    ₹{expense.amount.toFixed(2)}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger>
                        <span className="h-8 w-8 inline-flex items-center justify-center rounded-md hover:bg-muted cursor-pointer">
                          <MoreHorizontal className="h-4 w-4" />
                        </span>
                      </DropdownMenuTrigger>


                      <DropdownMenuContent align="end" className="w-56">

                        {/* Header (replaces DropdownMenuLabel safely) */}
                        <div className="px-2 py-1.5">
                          <p className="text-sm font-medium">Actions</p>
                          <p className="text-xs text-muted-foreground">Manage expense</p>
                        </div>

                        <div className="my-1 h-px bg-border" />

                        {/* Items */}
                        <DropdownMenuItem onClick={() => handleEdit(expense)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>

                        <DropdownMenuItem
                          onClick={() => {
                            console.log("Duplicate clicked", expense);
                            handleDuplicate(expense);
                          }}
                        >
                          <Copy className="mr-2 h-4 w-4" />
                          Duplicate
                        </DropdownMenuItem>

                        {expense.receiptUrl && (
                          <DropdownMenuItem onClick={() => handleDuplicate(expense)}>
                            <FileText className="mr-2 h-4 w-4" />
                            View Receipt
                          </DropdownMenuItem>
                        )}

                        <div className="my-1 h-px bg-border" />

                        <DropdownMenuItem
                          onClick={() => {
                            setSelectedExpense(expense);
                            setIsDeleteDialogOpen(true);
                          }}
                          className="text-red-600 focus:bg-red-50 focus:text-red-600"
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>

                      </DropdownMenuContent>

                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {isEditDialogOpen && (
        <ExpenseForm
          open={isEditDialogOpen}
          onOpenChange={setIsEditDialogOpen}
          expense={selectedExpense}
        />
      )}

      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the expense
              "{selectedExpense?.title}".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setSelectedExpense(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
