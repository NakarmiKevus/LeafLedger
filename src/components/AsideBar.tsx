import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Button from "./Button";
import Modal from "./Modal";
import TransactionForm from "./TransactionForm";
import Logo from "../assets/logo.png";

function AsideBar() {
  const [showForm, setShowForm] = useState(false);
  const navClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
      isActive
        ? "bg-[#e1e9e1] text-[#003B1B] font-semibold"
        : "text-gray-600 hover:bg-gray-100"
    }`;
  return (
    <div className="bg-white w-fit shrink-0 flex flex-col justify-between min-h-screen p-4 border-r border-gray-300">
      <div className="flex flex-col gap-6">
        <Link
          to="/"
          className="flex items-center gap-2 cursor-pointer transition-all duration-300 hover:translate-y-1"
        >
          <img src={Logo} alt="logo" className="w-8 h-auto" />
          <p>LeafLedger</p>
        </Link>
        <Button onClick={() => setShowForm(true)}>✚ Add transaction</Button>
        <div className="flex flex-col gap-4">
          <NavLink
            to="/dashboard"
            end // without end it matches with all other links
            className={navClass}
          >
            Dashboard
          </NavLink>

          <NavLink to="/dashboard/transactions" className={navClass}>
            Transactions
          </NavLink>
          <NavLink to="/dashboard/budgetPlanner" className={navClass}>
            Budget planner
          </NavLink>
          <NavLink to="/dashboard/cashflow" className={navClass}>
            Cashflow & savings
          </NavLink>
          <NavLink to="/dashboard/bills" className={navClass}>
            Recurring bills
          </NavLink>
        </div>
      </div>
      <div className="flex flex-col gap-2 ">
        <hr className="text-neutral-300" />
        <div className="flex gap-2">
          <div className="bg-gray-400 rounded-full p-2 text-center">NU</div>
          <div className="flex flex-col">
            <p className="text-slate-700 text-sm">New user</p>
            <p className="text-slate-700 text-sm">Personal budget</p>
          </div>
        </div>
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
export default AsideBar;
