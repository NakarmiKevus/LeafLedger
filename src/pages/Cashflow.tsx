import { useState } from "react";
import Button from "../components/Button";
import DashboardHead from "../components/DashboardHead";
import EmptyCard from "../components/EmptyCard";
import Modal from "../components/Modal";
import SavingPotForm from "../components/SavingPotForm";
import Saving from "../assets/saving.png";

function Cashflow() {
  const [showForm, setShowForm] = useState(false);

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
              <Button onClick={() => setShowForm(true)}>
                Create saving pot
              </Button>
            </>
          }
        />
      </div>
      <Modal
        isOpen={showForm}
        title="Create saving pot"
        onClose={() => setShowForm(false)}
      >
        <SavingPotForm onClose={() => setShowForm(false)} />
      </Modal>
    </div>
  );
}
export default Cashflow;
