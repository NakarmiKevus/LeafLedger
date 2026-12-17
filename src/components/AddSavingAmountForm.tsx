import { useState } from "react";
import Button from "./Button";

type Props = {
  onClose: () => void;
  onAdd: (amount: number) => void;
  remainingAmount: number;
};

function AddSavingAmountForm({ onClose, onAdd, remainingAmount }: Props) {
  const [amount, setAmount] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const value = Number(amount);

    if (value <= 0 || value > remainingAmount) {
      alert("Enter an amount within the remaining target.");
      return;
    }

    onAdd(value);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <p className="text-sm text-gray-500">
        Remaining: ${remainingAmount.toFixed(2)}
      </p>

      <input
        type="number"
        min="0.01"
        max={remainingAmount}
        step="0.01"
        placeholder="Enter amount"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        required
        className="w-full border border-gray-200 px-4 py-2 rounded-xl"
      />

      <div className="flex gap-4">
        <Button type="submit" className="flex-1">
          Add money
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

export default AddSavingAmountForm;
