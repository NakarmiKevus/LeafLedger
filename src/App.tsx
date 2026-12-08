import "./App.css";
import Footer from "./components/Footer";
import NavBar from "./components/Navbar";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import MonthlyBudget from "./pages/MonthlyBudget";
import Transactions from "./pages/Transactions";
import BudgetPlanner from "./pages/BudgetPlanner";
import Cashflow from "./pages/Cashflow";
import Bills from "./pages/Bills";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <NavBar />
              <Landing />
              <Footer />
            </>
          }
        />

        <Route path="/login" element={<Login />} />

        {/* Dashboard Layout */}
        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<MonthlyBudget />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="budgetPlanner" element={<BudgetPlanner />} />
          <Route path="cashflow" element={<Cashflow />} />
          <Route path="bills" element={<Bills />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
