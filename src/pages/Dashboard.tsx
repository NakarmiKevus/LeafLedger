import AsideBar from "../components/AsideBar";

import { Outlet } from "react-router-dom";
function Dashboard() {
  return (
    <div className="flex h-screen overflow-hidden">
      <AsideBar />
      <main className="flex flex-col gap-4 w-full flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}

export default Dashboard;
