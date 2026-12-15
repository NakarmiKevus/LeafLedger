type BudgetProps = {
  varient?: "primary" | "secondary";
  text?: string;
  amount: number;
  desc?: string;
  amountColor?: string;
};

function BudgetCard({
  varient = "primary",
  text,
  amount,
  desc,
  amountColor,
}: BudgetProps) {
  return (
    <div
      className={`flex flex-col gap-2 rounded-xl px-6 py-4 border border-gray-300 ${varient === "primary" ? "bg-[#f5f5f5]" : "bg-white"}`}
    >
      <p className="text-sm">{text}</p>
      <p className={`text-xl font-semibold ${amountColor || "text-gray-900"}`}>
        ${amount.toFixed(2)}
      </p>
      <p className="text-medium text-gray-600">{desc}</p>
    </div>
  );
}
export default BudgetCard;
