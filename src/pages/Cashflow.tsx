import { useEffect, useState } from "react";
import Button from "../components/Button";
import DashboardHead from "../components/DashboardHead";
import EmptyCard from "../components/EmptyCard";
import Modal from "../components/Modal";
import SavingPotForm from "../components/SavingPotForm";
import Saving from "../assets/saving.png";

import { useAuth } from "../context/useAuth";
import {
  deleteSavingGoals,
  getSavingGoals,
  updateSavingGoal,
} from "../services/savingGoalService";
import type { SavingGoal } from "../types/savingGoals";
import { Trash } from "lucide-react";
import AddSavingAmountForm from "../components/AddSavingAmountForm";

function Cashflow() {
  const { user } = useAuth();
  const [showForm, setShowForm] = useState(false);

  const [savingGoals, setSavingGoals] = useState<SavingGoal[]>([]);
  const [loading, setLoading] = useState(false);

  // which individual selected goal
  const [selectedGoal, setSelectedGoal] = useState<SavingGoal | null>(null);

  useEffect(() => {
    const fetchingSavingGoals = async () => {
      if (!user) {
        setSavingGoals([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const data = await getSavingGoals(user.uid);
        setSavingGoals(data);
      } catch (err) {
        console.log("Error fetching saving goals", err);
      } finally {
        setLoading(false);
      }
    };
    fetchingSavingGoals();
  }, [user, showForm]);

  const totalSaving = savingGoals.reduce(
    (total, goal) => total + goal.savedAmount,
    0,
  );

  const handleAddMoney = async (amount: number) => {
    if (!selectedGoal) return;

    try {
      const newAmount = selectedGoal.savedAmount + amount;

      await updateSavingGoal(selectedGoal.id, newAmount);

      setSavingGoals((prev) =>
        prev.map((goal) =>
          goal.id === selectedGoal.id
            ? { ...goal, savedAmount: newAmount }
            : goal,
        ),
      );

      setSelectedGoal(null);
      alert("Money added successfully!");
    } catch (error) {
      console.log("Error adding money:", error);
      alert("Failed to add money.");
    }
  };

  const handleDelete = async (savingGoalId: string) => {
    try {
      await deleteSavingGoals(savingGoalId);
      setSavingGoals((prev) => prev.filter((goal) => goal.id !== savingGoalId));
      alert("Saving goal deleted successfully");
    } catch (err) {
      console.log("Error deleting saving goals", err);
      alert("Failed to delete saiving goal");
    }
  };

  return (
    <div className="flex flex-col gap-7 ">
      <DashboardHead
        title="Savings & cashflow overview"
        description="No saving pots or cashflow history yet"
      />
      <div className="flex flex-col justify-center p-10">
        {loading ? (
          <p>Loading saving goals</p>
        ) : savingGoals.length === 0 ? (
          <EmptyCard
            src={Saving}
            title="Create your first saving pot"
            description="Set a target for an emergency fund, upcoming trip, or big purchase and add or withdraw money anytime."
            action={
              <>
                <Button onClick={() => setShowForm(true)}>
                  Create saving pot
                </Button>
              </>
            }
          />
        ) : (
          <>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Total savings</p>
                <h2 className="text-2xl font-semibold">
                  ${totalSaving.toFixed(2)}
                </h2>
              </div>

              <Button onClick={() => setShowForm(true)}>
                + Create saving pot
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {savingGoals.map((goal) => {
                const progress =
                  goal.targetAmount > 0
                    ? (goal.savedAmount / goal.targetAmount) * 100
                    : 0;

                return (
                  <div
                    key={goal.id}
                    className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col gap-4"
                  >
                    <h3 className="font-semibold text-gray-800">{goal.name}</h3>

                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Saved</span>
                      <span className="font-semibold">
                        ${goal.savedAmount.toFixed(2)} / $
                        {goal.targetAmount.toFixed(2)}
                      </span>
                    </div>

                    <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-[#037388] h-2 rounded-full"
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      />
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">
                        {progress.toFixed(0)}% completed
                      </span>
                      <span className="font-semibold text-[#037388]">
                        ${(goal.targetAmount - goal.savedAmount).toFixed(2)}{" "}
                        left
                      </span>
                    </div>

                    {goal.targetDate && (
                      <p className="text-xs text-gray-500">
                        Target date: {goal.targetDate}
                      </p>
                    )}
                    <div className="flex justify-between">
                      <Button onClick={() => setSelectedGoal(goal)}>
                        Add money
                      </Button>
                      <Button
                        varient="secondary"
                        className="text-red-400 flex justify-center item-center gap-6"
                        onClick={() => handleDelete(goal.id)}
                      >
                        <Trash className="w-4 h-auto" />
                        Delete
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
      <Modal
        isOpen={showForm}
        title="Create saving pot"
        onClose={() => setShowForm(false)}
      >
        <SavingPotForm onClose={() => setShowForm(false)} />
      </Modal>

      <Modal
        isOpen={selectedGoal !== null}
        title="Add money to saving pot"
        onClose={() => setSelectedGoal(null)}
      >
        {selectedGoal && (
          <AddSavingAmountForm
            remainingAmount={
              selectedGoal.targetAmount - selectedGoal.savedAmount
            }
            onClose={() => setSelectedGoal(null)}
            onAdd={handleAddMoney}
          />
        )}
      </Modal>
    </div>
  );
}
export default Cashflow;
