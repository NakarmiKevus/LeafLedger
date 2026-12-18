import { useState } from "react";
import { useAuth } from "../context/useAuth";
import Button from "./Button";
import { addRecurringBill } from "../services/recurringBillService";

type RecurringBillFormProps = {
  onClose: () => void;
};

function RecurringBillForm({ onClose }: RecurringBillFormProps) {
  const { user } = useAuth();

  const [billName, setBillName] = useState("");
  const [amount, setAmount] = useState("");
  const [frequency, setFrequency] = useState<"Monthly" | "Weekly" | "Yearly">(
    "Monthly",
  );
  const [nextDueDate, setNextDueDate] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!user) {
      alert("Please login first!");
      return;
    }

    if (Number(amount) <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    try {
      setLoading(true);
      await addRecurringBill(
        user.uid,
        billName,
        Number(amount),
        frequency,
        nextDueDate,
      );
      alert("Recurring bill added succesfully");
      onClose();
    } catch (err) {
      console.log("Error adding recurring bill", err);
      alert("Failed to add recurring bill");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-2">
        <p className="text-sm">Bill name</p>
        <input
          type="text"
          value={billName}
          onChange={(e) => setBillName(e.target.value)}
          placeholder="Rent"
          required
          className="w-full border border-gray-200 px-4 py-2 rounded-xl"
        />
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-sm">Amount</p>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="0"
          step="0.01"
          placeholder="0.00"
          required
          className="w-full border border-gray-200 px-4 py-2 rounded-xl"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <p className="text-sm">Frequency</p>
          <select
            value={frequency}
            onChange={(e) =>
              setFrequency(e.target.value as "Monthly" | "Weekly" | "Yearly")
            }
            className="w-full border border-gray-200 px-4 py-2 rounded-xl"
          >
            <option>Monthly</option>
            <option>Weekly</option>
            <option>Yearly</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-sm">Next due date</p>
          <input
            type="date"
            value={nextDueDate}
            onChange={(e) => setNextDueDate(e.target.value)}
            required
            className="w-full border border-gray-200 px-4 py-2 rounded-xl"
          />
        </div>
      </div>

      <div className="flex gap-4">
        <Button type="submit" className="flex-1">
          {loading ? "Saving..." : "Add recurring bill"}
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

export default RecurringBillForm;
