import { collection, addDoc, query, where, getDocs } from "firebase/firestore";
import { db } from "../SDK/firebase";
import type { Transaction } from "../types/transaction";

export const addTransaction = async (
  userId: string,
  type: "Expense" | "Income",
  description: string,
  amount: number,
  category: "Housing" | "Groceries" | "Dining" | "Transport" | "Other",
) => {
  const data = {
    userId,
    type,
    description,
    amount,
    category,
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
