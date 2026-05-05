import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import connectToDatabase from "@/lib/mongodb";
import Expense from "@/models/Expense";

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();

    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const search = searchParams.get("search");

    let query: any = { user: (session.user as any).id };

    if (category && category !== "all") {
      query.category = category;
    }

    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    const expenses = await Expense.find(query).sort({ date: -1 });

    return NextResponse.json(expenses, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { message: "Failed to fetch expenses", error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    await connectToDatabase();

    const newExpense = await Expense.create({
      ...body,
      user: (session.user as any).id,
    });

    return NextResponse.json(newExpense, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { message: "Failed to create expense", error: error.message },
      { status: 500 }
    );
  }
}
