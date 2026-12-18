import { addDoc, collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../SDK/firebase";
import type { RecurringBill } from "../types/recurringBill";

export const addRecurringBill = async (
  userId: string,
  billName: string,
  amount: number,
  frequency: "Monthly" | "Weekly" | "Yearly",
  nextDueDate: string,
) => {
  await addDoc(collection(db, "recurringBills"), {
    userId,
    billName,
    amount,
    frequency,
    nextDueDate,
    createdAt: new Date(),
  });
};

export const getRecurringBills = async (
  userId: string,
): Promise<RecurringBill[]> => {
  const q = query(
    collection(db, "recurringBills"),
    where("userId", "==", userId),
  );
  const snapshot = await getDocs(q);

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  })) as RecurringBill[];
};
