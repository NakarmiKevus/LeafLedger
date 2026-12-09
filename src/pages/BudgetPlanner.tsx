import { useState } from "react";
import Button from "../components/Button";
import DashboardHead from "../components/DashboardHead";
import EmptyCard from "../components/EmptyCard";
import Modal from "../components/Modal";
import BudgetForm from "../components/BudgetForm";
import Budget from "../assets/budget.png";

function BudgetPlanner() {
  const [showForm, setShowForm] = useState(false);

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
              <Button onClick={() => setShowForm(true)}>
                Create first budget
              </Button>
            </>
          }
        />
      </div>
      <Modal
        isOpen={showForm}
        title="Create budget category"
        onClose={() => setShowForm(false)}
      >
        <BudgetForm onClose={() => setShowForm(false)} />
      </Modal>
    </div>
  );
}
export default BudgetPlanner;
