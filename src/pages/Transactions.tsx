import Button from "../components/Button";
import DashboardHead from "../components/DashboardHead";
import EmptyCard from "../components/EmptyCard";

function Transactions() {
  return (
    <div className="flex flex-col gap-7 ">
      <DashboardHead
        title="Expense & income tracker"
        description="0 entries recorded for December"
      />
      <div className="flex flex-col justify-center p-10">
        <EmptyCard
          icon="💳"
          title="No transactions yet"
          description="Every paycheck or purchase you add will appear here with search, sorting, and category filters."
          action={
            <>
              <Button>Add first transaction</Button>
            </>
          }
        />
      </div>
    </div>
  );
}
export default Transactions;
