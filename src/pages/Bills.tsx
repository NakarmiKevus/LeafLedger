import { useState } from "react";
import Button from "../components/Button";
import DashboardHead from "../components/DashboardHead";
import EmptyCard from "../components/EmptyCard";
import Modal from "../components/Modal";
import RecurringBillForm from "../components/RecurringBillForm";
import Recurring from "../assets/bills.png";

function Bills() {
  const [showForm, setShowForm] = useState(false);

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
              <Button onClick={() => setShowForm(true)}>
                Add recurring bill
              </Button>
            </>
          }
        />
      </div>
      <Modal
        isOpen={showForm}
        title="Add recurring bill"
        onClose={() => setShowForm(false)}
      >
        <RecurringBillForm onClose={() => setShowForm(false)} />
      </Modal>
    </div>
  );
}
export default Bills;
