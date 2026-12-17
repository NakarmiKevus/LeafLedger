import {
  addDoc,
  collection,
  query,
  where,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../SDK/firebase";
import type { SavingGoal } from "../types/savingGoals";

export async function addSavingGoal(
  userId: string,
  name: string,
  targetAmount: number,
  targetDate: string,
) {
  await addDoc(collection(db, "savingGoals"), {
    userId,
    name,
    targetAmount,
    savedAmount: 0,
    targetDate,
    createdAt: new Date(),
  });
}

export async function getSavingGoals(userId: string) {
  const q = query(collection(db, "savingGoals"), where("userId", "==", userId));

  const snapshot = await getDocs(q);

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  })) as SavingGoal[];
}

export const deleteSavingGoals = async (savingGoalId: string) => {
  await deleteDoc(doc(db, "savingGoals", savingGoalId));
};

export const updateSavingGoal = async (
  savingGoalId: string,
  savedAmount: number,
) => {
  await updateDoc(doc(db, "savingGoals", savingGoalId), {
    savedAmount,
  });
};
