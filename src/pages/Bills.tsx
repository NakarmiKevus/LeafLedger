import Button from "../components/Button";
import DashboardHead from "../components/DashboardHead";
import EmptyCard from "../components/EmptyCard";
import Recurring from "../assets/bills.png";

function Bills() {
  return (
    <div className="flex flex-col gap-7 ">
      <DashboardHead
        title="Recurring bills"
        description="0 scheduled bills for December"
      />
      <div className="flex flex-col justify-center p-10">
        <EmptyCard
          src={Recurring}
          title="No recurring bills tracked"
          description="Add rent, utilities, or subscriptions to see what's paid, due soon, or upcoming each month."
          action={
            <>
              <Button>Add recurring bill</Button>
            </>
          }
        />
      </div>
    </div>
  );
}
export default Bills;
