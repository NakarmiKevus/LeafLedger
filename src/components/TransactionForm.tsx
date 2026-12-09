import Button from "./Button";

type TransactionFormProps = {
  onClose: () => void;
};

function TransactionForm({ onClose }: TransactionFormProps) {
  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="flex flex-col gap-2">
        <p className="text-sm">Type</p>
        <select className="w-full border border-gray-200 px-4 py-2 rounded-xl">
          <option>Expense</option>
          <option>Income</option>
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-sm">Description</p>
        <input
          type="text"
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
          placeholder="0.00"
          required
          className="w-full border border-gray-200 px-4 py-2 rounded-xl"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <p className="text-sm">Category</p>
          <select className="w-full border border-gray-200 px-4 py-2 rounded-xl">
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
