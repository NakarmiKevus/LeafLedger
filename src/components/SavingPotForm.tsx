import Button from "./Button";

type SavingPotFormProps = {
  onClose: () => void;
};

function SavingPotForm({ onClose }: SavingPotFormProps) {
  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="flex flex-col gap-2">
        <p className="text-sm">Pot name</p>
        <input
          type="text"
          placeholder="Emergency fund"
          required
          className="w-full border border-gray-200 px-4 py-2 rounded-xl"
        />
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-sm">Target amount</p>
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
        <p className="text-sm">Target date</p>
        <input
          type="date"
          className="w-full border border-gray-200 px-4 py-2 rounded-xl"
        />
      </div>

      <div className="flex gap-4">
        <Button type="submit" className="flex-1">
          Create saving pot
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
