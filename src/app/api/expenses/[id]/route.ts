import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import connectToDatabase from "@/lib/mongodb";
import Expense from "@/models/Expense";

export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> } // ✅ FIXED
) {
  try {
    const { id } = await context.params; // ✅ MUST await

    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();

    await connectToDatabase();

    const updatedExpense = await Expense.findOneAndUpdate(
      { _id: id, user: (session.user as any).id },
      body,
      { new: true }
    );

    if (!updatedExpense) {
      return NextResponse.json({ message: "Expense not found" }, { status: 404 });
    }

    return NextResponse.json(updatedExpense, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { message: "Failed to update expense", error: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> } // ✅ FIXED
) {
  try {
    const { id } = await context.params; // ✅ MUST await

    console.log("DELETE HIT:", id); // should now show correct ID

    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();

    const deletedExpense = await Expense.findOneAndDelete({
      _id: id,
      user: (session.user as any).id,
    });

    if (!deletedExpense) {
      return NextResponse.json({ message: "Expense not found" }, { status: 404 });
    }

    return NextResponse.json(
      { message: "Expense deleted successfully" },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { message: "Failed to delete expense", error: error.message },
      { status: 500 }
    );
  }
}
