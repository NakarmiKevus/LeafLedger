export type RecurringBill = {
  id: string;
  userId: string;
  billName: string;
  amount: number;
  frequency: "Monthly" | "Weekly" | "Yearly";
  nextDueDate: string;
  createdAt?: Date;
};
