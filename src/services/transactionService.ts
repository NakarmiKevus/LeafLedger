import {
  doc,
  collection,
  addDoc,
  query,
  where,
  getDocs,
  deleteDoc,
} from "firebase/firestore";
import { db } from "../SDK/firebase";
import type { Transaction } from "../types/transaction";

export const addTransaction = async (
  userId: string,
  type: "Expense" | "Income",
  description: string,
  amount: number,
  category:
    | "Housing"
    | "Groceries"
    | "Dining"
    | "Transport"
    | "Salary"
    | "Other",
  date: string,
) => {
  const data = {
    userId,
    type,
    description,
    amount,
    category,
    date,
    createdAt: new Date().toISOString(),
  };
  await addDoc(collection(db, "transactions"), data);
};

export const getTransactions = async (userId: string) => {
  const q = query(
    collection(db, "transactions"),
    where("userId", "==", userId),
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  })) as Transaction[];
};

export const deleteTransaction = async (transactionId: string) => {
  await deleteDoc(doc(db, "transactions", transactionId));
};
