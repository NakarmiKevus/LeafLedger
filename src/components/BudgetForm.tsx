import { useState, type FormEvent } from "react";
import Button from "./Button";
import { useAuth } from "../context/useAuth";
import { addBudget } from "../services/budgetService";

type BudgetFormProps = {
  onClose: () => void;
};

function BudgetForm({ onClose }: BudgetFormProps) {
  const { user } = useAuth();

  const [category, setCategory] = useState<
    "Housing" | "Groceries" | "Dining" | "Transport" | "Other"
  >("Groceries");
  const [monthlyLimit, setMonthlyLimit] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!user) {
      alert("Please login first!");
      return;
    }

    if (Number(monthlyLimit) <= 0) {
      alert("Monthly limit must be greater than 0.");
      return;
    }

    try {
      setLoading(true);

      const currentDate = new Date();

      await addBudget(
        user.uid,
        category.trim(),
        Number(monthlyLimit),
        notes.trim(),
        currentDate.getMonth() + 1,
        currentDate.getFullYear(),
      );

      alert("Budget created successfully!");

      onClose();
    } catch (error) {
      console.log("Error creating budget:", error);
      alert("Error creating budget. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-2">
        <p className="text-sm">Category name</p>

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
        <p className="text-sm">Monthly limit</p>

        <input
          type="number"
          min="0.01"
          step="0.01"
          placeholder="0.00"
          value={monthlyLimit}
          onChange={(event) => setMonthlyLimit(event.target.value)}
          required
          className="w-full border border-gray-200 px-4 py-2 rounded-xl"
        />
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-sm">Notes</p>

        <textarea
          placeholder="Optional notes about this category"
          rows={3}
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          className="w-full border border-gray-200 px-4 py-2 rounded-xl"
        />
      </div>

      <div className="flex gap-4">
        <Button type="submit" className="flex-1">
          {loading ? "Creating..." : "Create budget"}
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

export default BudgetForm;
