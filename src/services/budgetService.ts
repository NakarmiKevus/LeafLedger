import {
  doc,
  addDoc,
  collection,
  deleteDoc,
  getDocs,
  query,
  serverTimestamp,
  where,
} from "firebase/firestore";

import { db } from "../SDK/firebase";
import type { Budget } from "../types/budget";

export const addBudget = async (
  userId: string,
  category: string,
  monthlyLimit: number,
  notes: string,
  month: number,
  year: number,
) => {
  const budgetData = {
    userId,
    category,
    monthlyLimit,
    notes,
    month,
    year,
    createdAt: serverTimestamp(),
  };

  await addDoc(collection(db, "budgets"), budgetData);
};

export const getBudgets = async (userId: string): Promise<Budget[]> => {
  const q = query(collection(db, "budgets"), where("userId", "==", userId));

  const snapshot = await getDocs(q);

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  })) as Budget[];
};

export const deleteBudget = async (budgetId: string) => {
  await deleteDoc(doc(db, "budgets", budgetId));
};
