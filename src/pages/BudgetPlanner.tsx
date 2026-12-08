import Button from "../components/Button";
import DashboardHead from "../components/DashboardHead";
import EmptyCard from "../components/EmptyCard";
import Budget from "../assets/budget.png";

function BudgetPlanner() {
  return (
    <div className="flex flex-col gap-7 ">
      <DashboardHead
        title="Budget category planner"
        description="0 spending envelopes created"
      />
      <div className="flex flex-col justify-center p-10">
        <EmptyCard
          src={Budget}
          title="No budget categories yet"
          description="Create monthly spending envelopes like Groceries, Housing, or Dining to track how much you have left."
          action={
            <>
              <Button>Create first budget</Button>
            </>
          }
        />
      </div>
    </div>
  );
}
export default BudgetPlanner;
