import Button from "./Button";

type RecurringBillFormProps = {
  onClose: () => void;
};

function RecurringBillForm({ onClose }: RecurringBillFormProps) {
  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="flex flex-col gap-2">
        <p className="text-sm">Bill name</p>
        <input
          type="text"
          placeholder="Rent"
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
          <p className="text-sm">Frequency</p>
          <select className="w-full border border-gray-200 px-4 py-2 rounded-xl">
            <option>Monthly</option>
            <option>Weekly</option>
            <option>Yearly</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-sm">Next due date</p>
          <input
            type="date"
            required
            className="w-full border border-gray-200 px-4 py-2 rounded-xl"
          />
        </div>
      </div>

      <div className="flex gap-4">
        <Button type="submit" className="flex-1">
          Add recurring bill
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
