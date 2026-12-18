import { useEffect, useState } from "react";
import Button from "../components/Button";
import DashboardHead from "../components/DashboardHead";
import EmptyCard from "../components/EmptyCard";
import Modal from "../components/Modal";
import BudgetForm from "../components/BudgetForm";
import BudgetImage from "../assets/budget.png";
import { useAuth } from "../context/useAuth";
import { deleteBudget, getBudgets } from "../services/budgetService";
import { getTransactions } from "../services/transactionService";
import type { Budget } from "../types/budget";
import type { Transaction } from "../types/transaction";
import { Trash } from "lucide-react";
import BudgetCard from "../components/BudgetCard";
import { useDate } from "../context/useDate";

function BudgetPlanner() {
  const { user } = useAuth();
  const { selectedMonth, selectedYear } = useDate();

  const [showForm, setShowForm] = useState(false);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) {
        setBudgets([]);
        setTransactions([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);

        // Fetch budgets and transactions together
        const [budgetData, transactionData] = await Promise.all([
          getBudgets(user.uid),
          getTransactions(user.uid),
        ]);

        // Show budgets for the current month only
        const currentBudgets = budgetData.filter(
          (budget) =>
            budget.month === selectedMonth && budget.year === selectedYear,
        );

        setBudgets(currentBudgets);
        setTransactions(transactionData);
      } catch (error) {
        console.log("Error fetching budget data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user, showForm, selectedMonth, selectedYear]);

  const handleDelete = async (budgetId: string) => {
    try {
      await deleteBudget(budgetId);

      setBudgets((prev) => prev.filter((budget) => budget.id !== budgetId));
      alert("Budget deleted successfully");
    } catch (err) {
      console.log("Error deleting budget!", err);
    }
  };

  const totalIncome = transactions
    .filter((transaction) => {
      if (transaction.type !== "Income" || !transaction.date) {
        return false;
      }
      const [year, month] = transaction.date.split("-").map(Number);
      return month === selectedMonth && year === selectedYear;
    })
    .reduce((total, transaction) => total + transaction.amount, 0);

  const totalBudgetAllocated = budgets.reduce(
    (total, budget) => total + budget.monthlyLimit,
    0,
  );

  const remainingIncome = totalIncome - totalBudgetAllocated;

  const totalBudget = budgets.length;

  return (
    <div className="flex flex-col gap-7">
      <DashboardHead
        title="Budget category planner"
        description={`${budgets.length} spending envelopes created`}
      />

      <div className="flex flex-col gap-6 justify-center p-10">
        {/* Loading State */}
        {loading ? (
          <p>Loading budgets...</p>
        ) : budgets.length === 0 ? (
          /* Empty State */
          <EmptyCard
            src={BudgetImage}
            title="No budget categories yet"
            description="Create monthly spending envelopes like Groceries, Housing, or Dining to track how much you have left."
            action={
              <Button onClick={() => setShowForm(true)}>
                Create first budget
              </Button>
            }
          />
        ) : (
          /* Budget Categories */
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <BudgetCard
                varient="secondary"
                text="Monthly Income"
                amount={totalIncome}
                desc="Total income received this month"
              />

              <BudgetCard
                varient="secondary"
                text="Total Budget Allocated"
                amount={totalBudgetAllocated}
                desc="Total planned spending for this month"
              />

              <BudgetCard
                varient="secondary"
                text="Income Remaining"
                amount={remainingIncome}
                desc="Income after planned budgets"
                amountColor={
                  remainingIncome < 0 ? "text-red-600" : "text-green-600"
                }
              />
            </div>
            <div className="flex flex-col gap-4 bg-gradient-to-r from-[#f4f9f5] to-white border-gray-200 rounded-2xl shadow-sm px-8 py-4">
              <div className="flex justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">
                    Budget Planner
                  </h2>
                  <span className="text-xs bg-white border border-gray-200 text-gray-500 px-2.5 py-1 rounded-full">
                    {totalBudget} entities
                  </span>
                </div>
                <Button onClick={() => setShowForm(true)}>
                  + Create budget
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {budgets.map((budget) => {
                  // Find matching expenses for this budget
                  const spent = transactions
                    .filter(
                      (transaction) =>
                        transaction.type === "Expense" &&
                        transaction.category === budget.category,
                    )
                    .filter((transaction) => {
                      if (!transaction.date) return false;

                      const [year, month] = transaction.date
                        .split("-")
                        .map(Number);

                      return month === budget.month && year === budget.year;
                    })
                    .reduce(
                      (total, transaction) => total + transaction.amount,
                      0,
                    );

                  // Calculate remaining amount and progress
                  const remaining = budget.monthlyLimit - spent;

                  const progress =
                    budget.monthlyLimit > 0
                      ? (spent / budget.monthlyLimit) * 100
                      : 0;

                  const progressWidth = Math.min(progress, 100);

                  return (
                    <div
                      key={budget.id}
                      className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col gap-4"
                    >
                      <div className="flex justify-between items-center">
                        <h2 className="font-semibold text-gray-800">
                          {budget.category}
                        </h2>

                        <span className="text-xs bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full">
                          Monthly
                        </span>
                      </div>

                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-500">Spent</p>

                        <p className="text-sm font-semibold">
                          ${spent.toFixed(2)} / $
                          {budget.monthlyLimit.toFixed(2)}
                        </p>
                      </div>

                      <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-[#037388] h-2 rounded-full"
                          style={{ width: `${progressWidth}%` }}
                        />
                      </div>

                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">
                          {progress.toFixed(0)}% used
                        </span>

                        <span
                          className={`font-semibold ${
                            remaining < 0 ? "text-red-600" : "text-emerald-700"
                          }`}
                        >
                          ${remaining.toFixed(2)}{" "}
                          {remaining < 0 ? "over budget" : "left"}
                        </span>
                      </div>

                      {budget.notes && (
                        <p className="text-xs text-gray-500 border-t border-gray-100 pt-3">
                          {budget.notes}
                        </p>
                      )}
                      <Button
                        onClick={() => handleDelete(budget.id)}
                        varient="secondary"
                        className="text-red-400 flex justify-center item-center gap-6"
                      >
                        <Trash className="w-4 h-auto" />
                        Delete
                      </Button>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Create Budget Modal */}
      <Modal
        isOpen={showForm}
        title="Create budget category"
        onClose={() => setShowForm(false)}
      >
        <BudgetForm onClose={() => setShowForm(false)} />
      </Modal>
    </div>
  );
}

export default BudgetPlanner;
