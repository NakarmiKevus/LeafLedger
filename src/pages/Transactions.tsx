import { useEffect, useState } from "react";
import BudgetCard from "../components/BudgetCard";
import Button from "../components/Button";
import DashboardHead from "../components/DashboardHead";
import EmptyCard from "../components/EmptyCard";
import Modal from "../components/Modal";
import TransactionForm from "../components/TransactionForm";
import TransactionImage from "../assets/transaction.png";
import { useAuth } from "../context/useAuth";
import { getTransactions } from "../services/transactionService";
import type { Transaction } from "../types/transaction";
import { ArrowDownRight, ArrowUpRight, Wallet } from "lucide-react";

function Transactions() {
  const { user } = useAuth();

  const [showForm, setShowForm] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTransactions = async () => {
      if (!user) {
        setTransactions([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const data = await getTransactions(user.uid);
        setTransactions(data);
      } catch (error) {
        console.log("Error fetching transactions:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [user, showForm]);

  // Calculate total income
  const totalIncome = transactions
    .filter((transaction) => transaction.type === "Income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  // Calculate total expenses
  const totalExpenses = transactions
    .filter((transaction) => transaction.type === "Expense")
    .reduce((total, transaction) => total + transaction.amount, 0);

  // Calculate net cashflow
  const netCashflow = totalIncome - totalExpenses;

  return (
    <div className="flex flex-col gap-7">
      <DashboardHead
        title="Expense & income tracker"
        description={`${transactions.length} entries recorded`}
      />

      <div className="flex flex-col gap-8 justify-center p-10">
        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-4">
          <BudgetCard
            varient="secondary"
            text="Total income received"
            amount={totalIncome}
            desc="Total income recorded"
          />

          <BudgetCard
            varient="secondary"
            text="Total expenses paid"
            amount={totalExpenses}
            desc="Total expenses recorded"
          />

          <BudgetCard
            varient="secondary"
            text="Net cashflow"
            amount={netCashflow}
            desc="Income minus expenses"
          />
        </div>

        {/* Transaction List */}
        {loading ? (
          <p>Loading transactions...</p>
        ) : transactions.length === 0 ? (
          <EmptyCard
            src={TransactionImage}
            title="No transactions yet"
            description="Every paycheck or purchase you add will appear here with search, sorting, and category filters."
            action={
              <Button onClick={() => setShowForm(true)}>
                Add first transaction
              </Button>
            }
          />
        ) : (
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
            {/* Table Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-[#f4f9f5] to-white">
              <div className="flex items-center gap-2">
                <Wallet className="w-4 h-4 text-[#003B1B]" />

                <h2 className="font-semibold text-[#003B1B]">
                  Your transactions
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs bg-white border border-gray-200 text-gray-500 px-2.5 py-1 rounded-full">
                  {transactions.length}{" "}
                  {transactions.length === 1 ? "entry" : "entries"}
                </span>

                <Button onClick={() => setShowForm(true)}>
                  + Add transaction
                </Button>
              </div>
            </div>

            {/* Transactions Table */}
            <table className="w-full text-left text-sm">
              <thead className="bg-neutral-50/80 border-b border-gray-200 text-[11px] uppercase tracking-wider text-gray-500">
                <tr>
                  <th className="px-6 py-3 font-semibold">Type</th>
                  <th className="px-6 py-3 font-semibold">Description</th>
                  <th className="px-6 py-3 font-semibold text-right">Amount</th>
                  <th className="px-6 py-3 font-semibold">Category</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {transactions.map((transaction) => {
                  const isIncome = transaction.type === "Income";

                  return (
                    <tr
                      key={transaction.id}
                      className="transition-colors even:bg-neutral-50/50 hover:bg-[#f0f7f2]"
                    >
                      <td className="px-6 py-3">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                            isIncome
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-rose-100 text-rose-700"
                          }`}
                        >
                          {isIncome ? (
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          ) : (
                            <ArrowDownRight className="w-3.5 h-3.5" />
                          )}

                          {transaction.type}
                        </span>
                      </td>

                      <td className="px-6 py-3 font-medium text-gray-800">
                        {transaction.description}
                      </td>

                      <td
                        className={`px-6 py-3 text-right font-semibold tabular-nums ${
                          isIncome ? "text-emerald-700" : "text-gray-900"
                        }`}
                      >
                        {isIncome ? "+" : "-"}${transaction.amount.toFixed(2)}
                      </td>

                      <td className="px-6 py-3">
                        <span className="inline-block rounded-full bg-neutral-100 px-2.5 py-1 text-xs text-gray-600">
                          {transaction.category}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Transaction Modal */}
      <Modal
        isOpen={showForm}
        title="Add transaction"
        onClose={() => setShowForm(false)}
      >
        <TransactionForm onClose={() => setShowForm(false)} />
      </Modal>
    </div>
  );
}

export default Transactions;
