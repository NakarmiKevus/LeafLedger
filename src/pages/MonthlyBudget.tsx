import { useState } from "react";
import Button from "../components/Button";
import DashboardHead from "../components/DashboardHead";
import EmptyCard from "../components/EmptyCard";
import Modal from "../components/Modal";
import ProgressBar from "../components/ProgressBar";
import TransactionForm from "../components/TransactionForm";
import BudgetForm from "../components/BudgetForm";
import Dashboard from "../assets/dashboard.png";
import BudgetCard from "../components/BudgetCard";

function MonthlyBudget() {
  const [showTransactionForm, setShowTransactionForm] = useState(false);
  const [showBudgetForm, setShowBudgetForm] = useState(false);

  return (
    <div className="flex flex-col">
      <DashboardHead
        title="Monthly budget"
        description="Welcome! Set up your first budget or log a transaction to begin."
      />

      <div className="flex flex-col gap-4 justify-center px-6 py-4">
        {/* Monthly Budget Overview */}
        <div className="bg-white flex flex-col gap-4 px-10 py-4 rounded-xl border border-gray-300">
          <div className="flex flex-col gap-4">
            <div className="flex justify-between gap-4">
              <p className="text-xs">Left to spend in December</p>

              <div className="bg-neutral-300 px-4 py-1 rounded-2xl">
                <p className="text-xs">No budget set</p>
              </div>
            </div>

            <h1 className="text-5xl font-bold">$0.00</h1>

            <ProgressBar value={0} />

            <hr className="text-neutral-300" />
          </div>

          {/* Budget Summary Cards */}
          <div className="grid grid-cols-3 gap-4">
            <BudgetCard text="Monthly income" amount={0.0} />
            <BudgetCard text="Monthly spending" amount={0.0} />
            <BudgetCard text="Planned savings" amount={0.0} />
          </div>
        </div>

        {/* Empty Budget State */}
        <EmptyCard
          src={Dashboard}
          title="Your December ledger is empty"
          description="Start by logging your monthly income or first expense, or create your first budget category."
          action={
            <>
              <Button onClick={() => setShowTransactionForm(true)}>
                Log first transaction
              </Button>

              <Button
                varient="secondary"
                onClick={() => setShowBudgetForm(true)}
              >
                Create a budget
              </Button>
            </>
          }
        />
      </div>

      {/* Add Transaction Modal */}
      <Modal
        isOpen={showTransactionForm}
        title="Add transaction"
        onClose={() => setShowTransactionForm(false)}
      >
        <TransactionForm onClose={() => setShowTransactionForm(false)} />
      </Modal>

      {/* Create Budget Modal */}
      <Modal
        isOpen={showBudgetForm}
        title="Create budget category"
        onClose={() => setShowBudgetForm(false)}
      >
        <BudgetForm onClose={() => setShowBudgetForm(false)} />
      </Modal>
    </div>
  );
}

export default MonthlyBudget;
