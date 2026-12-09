import { useState } from "react";
import BudgetCard from "../components/BudgetCard";
import Button from "../components/Button";
import DashboardHead from "../components/DashboardHead";
import EmptyCard from "../components/EmptyCard";
import Modal from "../components/Modal";
import TransactionForm from "../components/TransactionForm";
import Transaction from "../assets/transaction.png";

function Transactions() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="flex flex-col gap-7 ">
      <DashboardHead
        title="Expense & income tracker"
        description="0 entries recorded for December"
      />
      <div className="flex flex-col gap-8 justify-center p-10">
        <div className="grid grid-cols-3 gap-4">
          <BudgetCard
            varient="secondary"
            text="Total income received"
            amount={0.0}
            desc="No income logged yet"
          />
          <BudgetCard
            varient="secondary"
            text="Total expenses paid"
            amount={0.0}
            desc="No expenses logged yet"
          />
          <BudgetCard
            varient="secondary"
            text="Net cashflow"
            amount={0.0}
            desc="Waiting for your first entry"
          />
        </div>
        <EmptyCard
          src={Transaction}
          title="No transactions yet"
          description="Every paycheck or purchase you add will appear here with search, sorting, and category filters."
          action={
            <>
              <Button onClick={() => setShowForm(true)}>
                Add first transaction
              </Button>
            </>
          }
        />
      </div>
      <Modal
        isOpen={showForm}
        title="Add transaction"
        onClose={() => setShowForm(false)}
      >
        <TransactionForm onClose={() => setShowForm(false)} />
      </Modal>
    </div>
  );
}
export default Transactions;
