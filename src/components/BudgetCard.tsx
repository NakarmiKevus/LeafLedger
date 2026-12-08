type BudgetProps = {
  text: string;
  amount: number;
  desc?: string;
};

function BudgetCard({ text, amount, desc }: BudgetProps) {
  return (
    <div className="flex flex-col gap-2 bg-neutral-300 rounded-xl px-6 py-4">
      <p className="text-sm text-slate-700 ">{text}</p>
      <p className="text-xl font-semibold">${amount}</p>
      <p className="text-xl font-semibold">{desc}</p>
    </div>
  );
}
export default BudgetCard;
