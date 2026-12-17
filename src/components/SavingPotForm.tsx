import { useState, type FormEvent } from "react";
import { useAuth } from "../context/useAuth";
import Button from "./Button";
import { addSavingGoal } from "../services/savingGoalService";

type SavingPotFormProps = {
  onClose: () => void;
};

function SavingPotForm({ onClose }: SavingPotFormProps) {
  const { user } = useAuth();

  const [name, setName] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [targetDate, setTargetDate] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!user) {
      alert("Please login first!");
      return;
    }

    try {
      setLoading(true);
      await addSavingGoal(user.uid, name, Number(targetAmount), targetDate);
      alert("Saving goal created successfully!");
      onClose();
    } catch (err) {
      console.log("Error creating saving goal", err);
      alert("Failed to create saving goal");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-2">
        <p className="text-sm">Pot name</p>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Emergency fund"
          required
          className="w-full border border-gray-200 px-4 py-2 rounded-xl"
        />
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-sm">Target amount</p>
        <input
          type="number"
          value={targetAmount}
          onChange={(e) => setTargetAmount(e.target.value)}
          min="0"
          step="0.01"
          placeholder="0.00"
          required
          className="w-full border border-gray-200 px-4 py-2 rounded-xl"
        />
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-sm">Target date</p>
        <input
          type="date"
          value={targetDate}
          onChange={(e) => setTargetDate(e.target.value)}
          className="w-full border border-gray-200 px-4 py-2 rounded-xl"
        />
      </div>

      <div className="flex gap-4">
        <Button type="submit" className="flex-1" disabled={loading}>
          {loading ? "Creating..." : "Create saving pot"}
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

export default SavingPotForm;
