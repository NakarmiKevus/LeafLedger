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
import {
  deleteTransaction,
  getTransactions,
} from "../services/transactionService";
import type { Transaction } from "../types/transaction";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUp,
  ArrowUpDown,
  ArrowUpRight,
  Search,
  Trash,
  Wallet,
} from "lucide-react";
import { useDate } from "../context/useDate";

type TypeFilter = "All" | "Income" | "Expense";
type SortOption = "Latest" | "Oldest" | "Highest" | "Lowest";

const typeFilterOptions: DropdownOption<TypeFilter>[] = [
  { value: "All", label: "All types" },
  { value: "Income", label: "Income" },
  { value: "Expense", label: "Expense" },
];

const sortOptions: DropdownOption<SortOption>[] = [
  { value: "Latest", label: "Latest date first" },
  { value: "Oldest", label: "Oldest date first" },
  { value: "Highest", label: "Highest amount" },
  { value: "Lowest", label: "Lowest amount" },
];

// Use the transaction's own date, falling back to when it was created.
const getTransactionTimestamp = (transaction: Transaction) => {
  if (transaction.date) {
    const time = new Date(`${transaction.date}T00:00:00`).getTime();

    if (!Number.isNaN(time)) {
      return time;
    }
  }

  return transaction.createdAt ? new Date(transaction.createdAt).getTime() : 0;
};

const formatTransactionDate = (transaction: Transaction) => {
  if (!transaction.date) {
    return "—";
  }

  const date = new Date(`${transaction.date}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return transaction.date;
  }

  return date.toLocaleDateString(undefined, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

function Transactions() {
  const { user } = useAuth();
  const { selectedMonth, selectedYear } = useDate();

  const [showForm, setShowForm] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("All");
  const [sortBy, setSortBy] = useState<SortOption>("Latest");
  const [searchTerm, setSearchTerm] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const transactionsPerPage = 5;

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
  }, [user, showForm, selectedMonth, selectedYear]);

  // Calculate total income
  const filteredTransactions = transactions.filter((transaction) => {
    if (!transaction.date) return false;

    const [year, month] = transaction.date.split("-").map(Number);

    return month === selectedMonth && year === selectedYear;
  });

  // Calculate total income
  const totalIncome = filteredTransactions
    .filter((transaction) => transaction.type === "Income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  // Calculate total expenses
  const totalExpenses = filteredTransactions
    .filter((transaction) => transaction.type === "Expense")
    .reduce((total, transaction) => total + transaction.amount, 0);

  // Calculate net cashflow
  const netCashflow = totalIncome - totalExpenses;

  // Apply the type and description filters, then sort the visible transactions
  const normalizedSearch = searchTerm.trim().toLowerCase();

  const visibleTransactions = filteredTransactions
    .filter(
      (transaction) => typeFilter === "All" || transaction.type === typeFilter,
    )
    .filter(
      (transaction) =>
        normalizedSearch === "" ||
        transaction.description.toLowerCase().includes(normalizedSearch),
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "Oldest":
          return getTransactionTimestamp(a) - getTransactionTimestamp(b);
        case "Highest":
          return b.amount - a.amount;
        case "Lowest":
          return a.amount - b.amount;
        default:
          return getTransactionTimestamp(b) - getTransactionTimestamp(a);
      }
    });

  const toggleDateSort = () => {
    setSortBy((current) => (current === "Latest" ? "Oldest" : "Latest"));
  };

  const totalPages = Math.ceil(
    visibleTransactions.length / transactionsPerPage,
  );

  const startIndex = (currentPage - 1) * transactionsPerPage;

  const currentTransactions = visibleTransactions.slice(
    startIndex,
    startIndex + transactionsPerPage,
  );

  // Delete transaction
  const handleDelete = async (transactionId: string) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this transaction?",
    );

    if (!confirmDelete) return;

    try {
      await deleteTransaction(transactionId);

      setTransactions((prev) =>
        prev.filter((transaction) => transaction.id !== transactionId),
      );

      alert("Successfully deleted transaction!");
    } catch (err) {
      console.log("Error deleting transaction!!!", err);
      alert("Failed to delete transaction. Please try again.");
    }
  };

  return (
    <div className="flex flex-col ">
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

                <span className="text-xs bg-white border border-gray-200 text-gray-500 px-2.5 py-1 rounded-full">
                  {visibleTransactions.length}
                  {visibleTransactions.length !== transactions.length
                    ? ` of ${transactions.length}`
                    : ""}{" "}
                  {transactions.length === 1 ? "entry" : "entries"}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 w-4 h-4 -translate-y-1/2 text-gray-400" />

                  <input
                    type="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search descriptions..."
                    aria-label="Search transactions by description"
                    className="w-56 rounded-xl border border-gray-300 bg-white py-2 pl-9 pr-4 text-sm text-black placeholder:text-gray-400 transition-colors focus:border-[#003B1B] focus:outline-none"
                  />
                </div>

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

                <Button onClick={() => setShowForm(true)}>
                  + Add transaction
                </Button>
              </div>
            </div>

            {/* Transactions Table */}
            <div className="overflow-x-auto rounded-b-2xl">
              <table className="w-full text-left text-sm">
                <thead className="bg-neutral-50/80 border-b border-gray-200 text-[11px] uppercase tracking-wider text-gray-500">
                  <tr>
                    <th className="px-6 py-3 font-semibold">Type</th>
                    <th className="px-6 py-3 font-semibold">
                      <button
                        type="button"
                        onClick={toggleDateSort}
                        title="Sort by date"
                        className="inline-flex items-center gap-1 uppercase tracking-wider cursor-pointer transition-colors hover:text-[#003B1B]"
                      >
                        Date
                        {sortBy === "Latest" ? (
                          <ArrowDown className="w-3.5 h-3.5" />
                        ) : sortBy === "Oldest" ? (
                          <ArrowUp className="w-3.5 h-3.5" />
                        ) : (
                          <ArrowUpDown className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </th>
                    <th className="px-6 py-3 font-semibold">Description</th>
                    <th className="px-6 py-3 font-semibold text-right">
                      Amount
                    </th>
                    <th className="px-6 py-3 font-semibold ">Category</th>
                    <th className="px-12 py-3 font-semibold">Delete</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {visibleTransactions.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-6 py-10 text-center text-gray-500"
                      >
                        No transactions match your filters.
                      </td>
                    </tr>
                  ) : (
                    currentTransactions.map((transaction) => {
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

                          <td className="px-6 py-3 whitespace-nowrap tabular-nums text-gray-600">
                            {formatTransactionDate(transaction)}
                          </td>

                          <td className="px-6 py-3 font-medium text-gray-800">
                            {transaction.description}
                          </td>

                          <td
                            className={`px-6 py-3 text-right font-semibold tabular-nums ${
                              isIncome ? "text-emerald-700" : "text-red-400"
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

                          <td className="px-6 py-3 text-center">
                            <Button
                              onClick={() => handleDelete(transaction.id)}
                              varient="secondary"
                              className="text-red-400 flex items-center justify-center gap-2"
                            >
                              <Trash className="w-4 h-4" />
                              Delete
                            </Button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
              {totalPages > 1 && (
                <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
                  <Button
                    varient="secondary"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((prev) => prev - 1)}
                  >
                    Previous
                  </Button>
                  <p>
                    Page {currentPage} of {totalPages}
                  </p>
                  <Button
                    varient="secondary"
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage((prev) => prev + 1)}
                  >
                    Next
                  </Button>
                </div>
              )}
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
