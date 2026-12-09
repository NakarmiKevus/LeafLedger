import Button from "./Button";

type BudgetFormProps = {
  onClose: () => void;
};

function BudgetForm({ onClose }: BudgetFormProps) {
  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="flex flex-col gap-2">
        <p className="text-sm">Category name</p>
        <input
          type="text"
          placeholder="Groceries"
          required
          className="w-full border border-gray-200 px-4 py-2 rounded-xl"
        />
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-sm">Monthly limit</p>
        <input
          type="number"
          min="0"
          step="0.01"
          placeholder="0.00"
          required
          className="w-full border border-gray-200 px-4 py-2 rounded-xl"
        />
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-sm">Notes</p>
        <textarea
          placeholder="Optional notes about this category"
          rows={3}
          className="w-full border border-gray-200 px-4 py-2 rounded-xl"
        />
      </div>

      <div className="flex gap-4">
        <Button type="submit" className="flex-1">
          Create budget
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
