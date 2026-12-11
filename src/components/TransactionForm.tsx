import { useState, type FormEvent } from "react";
import { useAuth } from "../context/useAuth";
import Button from "./Button";
import { addTransaction } from "../services/transactionService";

type TransactionFormProps = {
  onClose: () => void;
};

function TransactionForm({ onClose }: TransactionFormProps) {
  const { user } = useAuth();

  const [type, setType] = useState<"Expense" | "Income">("Expense");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<
    "Housing" | "Groceries" | "Dining" | "Transport" | "Other"
  >("Groceries");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!user) {
      alert("Please login first!");
      return;
    }

    try {
      await addTransaction(
        user.uid,
        type,
        description,
        Number(amount),
        category,
      );
      alert("Transaction added successfully");
      onClose();
    } catch (err) {
      console.log(err);
      alert("Error adding transaction");
    }
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-2">
        <p className="text-sm">Type</p>
        <select
          value={type}
          onChange={(e) => setType(e.target.value as "Expense" | "Income")}
          className="w-full border border-gray-200 px-4 py-2 rounded-xl"
        >
          <option>Expense</option>
          <option>Income</option>
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-sm">Description</p>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Groceries at the market"
          required
          className="w-full border border-gray-200 px-4 py-2 rounded-xl"
        />
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-sm">Amount</p>
        <input
          type="number"
          min="0"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0.00"
          required
          className="w-full border border-gray-200 px-4 py-2 rounded-xl"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <p className="text-sm">Category</p>
          <select
            value={category}
            onChange={(e) =>
              setCategory(
                e.target.value as
                  | "Groceries"
                  | "Housing"
                  | "Dining"
                  | "Transport"
                  | "Other",
              )
            }
            className="w-full border border-gray-200 px-4 py-2 rounded-xl"
          >
            <option>Groceries</option>
            <option>Housing</option>
            <option>Dining</option>
            <option>Transport</option>
            <option>Other</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-sm">Date</p>
          <input
            type="date"
            required
            className="w-full border border-gray-200 px-4 py-2 rounded-xl"
          />
        </div>
      </div>

      <div className="flex gap-4">
        <Button type="submit" className="flex-1">
          Add transaction
        </Button>
        <Button
          type="button"
          varient="secondary"
          className="flex-1"
          onClick={onClose}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}

export default TransactionForm;
