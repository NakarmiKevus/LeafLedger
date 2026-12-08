import Button from "../components/Button";
import DashboardHead from "../components/DashboardHead";
import EmptyCard from "../components/EmptyCard";

function MonthlyBudget() {
  return (
    <div className="flex flex-col gap-7 ">
      <DashboardHead
        title="Monthly budget"
        description="28 days remaining in December"
      />
      <div className="flex flex-col justify-center p-10">
        <EmptyCard
          icon="💳"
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
