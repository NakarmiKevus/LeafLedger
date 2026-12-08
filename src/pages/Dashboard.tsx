import AsideBar from "../components/AsideBar";

import { Outlet } from "react-router-dom";
function Dashboard() {
  return (
    <div className="flex h-screen">
      <AsideBar />
      <main className="flex flex-col gap-4 w-full">
        <Outlet />
      </main>
    </div>
  );
}

export default Dashboard;
