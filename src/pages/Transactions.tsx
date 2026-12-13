import { useEffect, useState } from "react";
import BudgetCard from "../components/BudgetCard";
import Button from "../components/Button";
import DashboardHead from "../components/DashboardHead";
import EmptyCard from "../components/EmptyCard";
import Modal from "../components/Modal";
import TransactionForm from "../components/TransactionForm";
import Dropdown, { type DropdownOption } from "../components/Dropdown";
import TransactionImage from "../assets/transaction.png";
import { useAuth } from "../context/useAuth";
import { getTransactions } from "../services/transactionService";
import type { Transaction } from "../types/transaction";
import { ArrowDownRight, ArrowUpRight, Wallet } from "lucide-react";

type TypeFilter = "All" | "Income" | "Expense";
type SortOption = "Latest" | "Oldest" | "Highest" | "Lowest";

const typeFilterOptions: DropdownOption<TypeFilter>[] = [
  { value: "All", label: "All types" },
  { value: "Income", label: "Income" },
  { value: "Expense", label: "Expense" },
];

const sortOptions: DropdownOption<SortOption>[] = [
  { value: "Latest", label: "Latest first" },
  { value: "Oldest", label: "Oldest first" },
  { value: "Highest", label: "Highest amount" },
  { value: "Lowest", label: "Lowest amount" },
];

const getCreatedAt = (transaction: Transaction) =>
  transaction.createdAt ? new Date(transaction.createdAt).getTime() : 0;

function Transactions() {
  const { user } = useAuth();

  const [showForm, setShowForm] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("All");
  const [sortBy, setSortBy] = useState<SortOption>("Latest");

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

  // Apply the type filter, then sort the visible transactions
  const visibleTransactions = transactions
    .filter(
      (transaction) =>
        typeFilter === "All" || transaction.type === typeFilter,
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "Oldest":
          return getCreatedAt(a) - getCreatedAt(b);
        case "Highest":
          return b.amount - a.amount;
        case "Lowest":
          return a.amount - b.amount;
        default:
          return getCreatedAt(b) - getCreatedAt(a);
      }
    });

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
          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm">
            {/* Table Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-[#f4f9f5] to-white rounded-t-2xl">
              <div className="flex items-center gap-2">
                <Wallet className="w-4 h-4 text-[#003B1B]" />

                <h2 className="font-semibold text-[#003B1B]">
                  Your transactions
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Dropdown
                  label="Type"
                  value={typeFilter}
                  options={typeFilterOptions}
                  onChange={setTypeFilter}
                />

                <Dropdown
                  label="Sort by"
                  value={sortBy}
                  options={sortOptions}
                  onChange={setSortBy}
                />

                <span className="text-xs bg-white border border-gray-200 text-gray-500 px-2.5 py-1 rounded-full">
                  {visibleTransactions.length}
                  {visibleTransactions.length !== transactions.length
                    ? ` of ${transactions.length}`
                    : ""}{" "}
                  {transactions.length === 1 ? "entry" : "entries"}
                </span>

                <Button onClick={() => setShowForm(true)}>
                  + Add transaction
                </Button>
              </div>
            </div>

            {/* Transactions Table */}
            <div className="overflow-hidden rounded-b-2xl">
              <table className="w-full text-left text-sm">
                <thead className="bg-neutral-50/80 border-b border-gray-200 text-[11px] uppercase tracking-wider text-gray-500">
                  <tr>
                    <th className="px-6 py-3 font-semibold">Type</th>
                    <th className="px-6 py-3 font-semibold">Description</th>
                    <th className="px-6 py-3 font-semibold text-right">
                      Amount
                    </th>
                    <th className="px-6 py-3 font-semibold">Category</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {visibleTransactions.length === 0 ? (
                    <tr>
                      <td
                        colSpan={4}
                        className="px-6 py-10 text-center text-gray-500"
                      >
                        No transactions match your filters.
                      </td>
                    </tr>
                  ) : (
                    visibleTransactions.map((transaction) => {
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
                            {isIncome ? "+" : "-"}$
                            {transaction.amount.toFixed(2)}
                          </td>

                          <td className="px-6 py-3">
                            <span className="inline-block rounded-full bg-neutral-100 px-2.5 py-1 text-xs text-gray-600">
                              {transaction.category}
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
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
