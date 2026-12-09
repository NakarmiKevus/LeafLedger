import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-white">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 flex justify-between ">
        <div>
          <p className="text-slate-700 text-sm">
            LeafLedger: Personal Budget & Expense Workspace
          </p>
        </div>
        <div className="flex gap-4 justify-between text-sm text-slate-700">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/dashboard/transactions">Transactions</Link>
          <Link to="/dashboard/budgetPlanner">Budget planner</Link>
          <Link to="/dashboard/cashflow">Cashflow & savings</Link>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
