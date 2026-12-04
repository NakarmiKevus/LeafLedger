function NavBar() {
  return (
    <nav className="max-w-7xl mx-auto p-4 sm:p-6">
      <div className="flex justify-between gap-4">
        <div>
          <p>LeafLedger</p>
        </div>
        <div className="flex justify-between gap-4">
          <p>Features</p>
          <p>Transactions</p>
          <p>Budget planner</p>
          <p>Cashflow & savings</p>
        </div>
        <div className="flex justify-between gap-4">
          <button>Login</button>
          <button>Open dashboard</button>
        </div>
      </div>
    </nav>
  );
}
export default NavBar;
