import Button from "./Button";
import Logo from "../assets/logo.png";
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/authContext";

function NavBar() {
  const navigate = useNavigate();

  const context = useContext(AuthContext);

  if (!context) return null;

  const { user, logout } = context;

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <nav className="bg-white">
      <div className="max-w-7xl mx-auto p-4 flex justify-between items-center gap-4">
        <Link
          to="/"
          className="flex items-center gap-2 cursor-pointer transition-all duration-300 hover:translate-y-1"
        >
          <img src={Logo} alt="logo" className="w-8 h-auto" />
          <p>LeafLedger</p>
        </Link>

        <div className="flex justify-between gap-4">
          <a
            href="#features"
            className="text-slate-700 text-sm cursor-pointer transition-all duration-300 hover:translate-y-1"
          >
            Features
          </a>

          <Link
            to="/dashboard/transactions"
            className="text-slate-700 text-sm cursor-pointer transition-all duration-300 hover:translate-y-1"
          >
            Transactions
          </Link>

          <Link
            to="/dashboard/budgetPlanner"
            className="text-slate-700 text-sm cursor-pointer transition-all duration-300 hover:translate-y-1"
          >
            Budget planner
          </Link>

          <Link
            to="/dashboard/cashflow"
            className="text-slate-700 text-sm cursor-pointer transition-all duration-300 hover:translate-y-1"
          >
            Cashflow & savings
          </Link>
        </div>

        <div className="flex justify-between gap-4">
          {user ? (
            <Button onClick={handleLogout} varient="primary">
              Logout
            </Button>
          ) : (
            <Link to="/login">
              <Button varient="primary">Login</Button>
            </Link>
          )}

          <Button onClick={() => navigate("/dashboard")}>Open dashboard</Button>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
