import mongoose, { Schema, Document, Model } from "mongoose";

export interface IExpense extends Document {
  user: mongoose.Types.ObjectId;
  title: string;
  amount: number;
  category: string;
  date: Date;
  paymentMethod: string;
  notes?: string;
  tags?: string[];
  status: "completed" | "pending" | "cancelled";
  receiptUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ExpenseSchema: Schema<IExpense> = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: [true, "Please provide a title"],
    },
    amount: {
      type: Number,
      required: [true, "Please provide an amount"],
    },
    category: {
      type: String,
      required: [true, "Please provide a category"],
    },
    date: {
      type: Date,
      required: [true, "Please provide a date"],
      default: Date.now,
    },
    paymentMethod: {
      type: String,
      required: [true, "Please provide a payment method"],
    },
    notes: {
      type: String,
    },
    tags: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      enum: ["completed", "pending", "cancelled"],
      default: "completed",
    },
    receiptUrl: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

const Expense: Model<IExpense> = mongoose.models.Expense || mongoose.model<IExpense>("Expense", ExpenseSchema);

export default Expense;
