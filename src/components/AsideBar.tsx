import { Link } from "react-router-dom";
import Button from "./Button";
import Logo from "../assets/logo.png";

function AsideBar() {
  return (
    <div className="bg-white w-fit shrink-0 flex flex-col justify-between min-h-screen p-4 border-r border-gray-400">
      <div className="flex flex-col gap-6">
        <Link
          to="/"
          className="flex items-center gap-2 cursor-pointer transition-all duration-300 hover:translate-y-1"
        >
          <img src={Logo} alt="logo" className="w-8 h-auto" />
          <p>LeafLedger</p>
        </Link>
        <Button>✚ Add transaction</Button>
        <div className="flex flex-col gap-4">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/dashboard/transactions">Transactions</Link>
          <Link to="/dashboard/budgetPlanner">Budget planner</Link>
          <Link to="/dashboard/cashflow">Cashflow & savings</Link>
          <Link to="/dashboard/bills">Recurring bills</Link>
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
    </div>
  );
}
export default AsideBar;
