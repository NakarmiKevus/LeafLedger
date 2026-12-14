export type Transaction = {
  id: string;
  userId: string;
  type: "Expense" | "Income";
  description: string;
  amount: number;
  category:
    | "Housing"
    | "Groceries"
    | "Dining"
    | "Transport"
    | "Salary"
    | "Other";
  date?: string;
  createdAt?: string;
};
