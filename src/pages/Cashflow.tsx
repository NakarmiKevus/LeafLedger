import Button from "../components/Button";
import DashboardHead from "../components/DashboardHead";
import EmptyCard from "../components/EmptyCard";
import Saving from "../assets/saving.png";

function Cashflow() {
  return (
    <div className="flex flex-col gap-7 ">
      <DashboardHead
        title="Savings & cashflow overview"
        description="No saving pots or cashflow history yet"
      />
      <div className="flex flex-col justify-center p-10">
        <EmptyCard
          src={Saving}
          title="Create your first saving pot"
          description="Set a target for an emergency fund, upcoming trip, or big purchase and add or withdraw money anytime."
          action={
            <>
              <Button>Create saving pot</Button>
            </>
          }
        />
      </div>
    </div>
  );
}
export default Cashflow;
