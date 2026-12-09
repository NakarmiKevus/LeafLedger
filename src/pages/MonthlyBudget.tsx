import BudgetCard from "../components/BudgetCard";
import Button from "../components/Button";
import DashboardHead from "../components/DashboardHead";
import EmptyCard from "../components/EmptyCard";
import Dashboard from "../assets/dashboard.png";

function MonthlyBudget() {
  return (
    <div className="flex flex-col">
      <DashboardHead
        title="Monthly budget"
        description="Welcome! Set up your first budget or log a transaction to begin."
      />

      <div className="flex flex-col gap-4 justify-center px-6 py-4 ">
        <div className="bg-white flex flex-col gap-4 px-10 py-4 rounded-xl border border-gray-300">
          <div className="flex flex-col gap-4">
            <div className="flex justify-between gap-4">
              <p className="text-xs ">Left to spend in December</p>
              <div className="bg-neutral-300 px-4 py-1 rounded-2xl">
                <p className="text-xs ">No budget set</p>
              </div>
            </div>

            <h1 className="text-5xl font-bold">$0.00</h1>
            <progress value={0.0} className="w-full"></progress>
            <hr className="text-neutral-300" />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <BudgetCard text="Monthly income" amount={0.0} />
            <BudgetCard text="Monthly spending" amount={0.0} />
            <BudgetCard text="Planned savings" amount={0.0} />
          </div>
        </div>
        <EmptyCard
          src={Dashboard}
          title="Your December ledger is empty"
          description="Start by logging your monthly income or first expense, or create your first budget category."
          action={
            <>
              <Button>Log first transaction</Button>
              <Button varient="secondary">Create a budget</Button>
            </>
          }
        />
      </div>
    </div>
  );
}
export default MonthlyBudget;
