export type Transaction = {
  id: string;
  userId: string;
  type: "Expense" | "Income";
  description: string;
  amount: number;
  category: "Housing" | "Groceries" | "Dining" | "Transport" | "Other";
  createdAt?: string;
};
