import { Outlet } from "react-router-dom";

function DashboardLayout() {
  return (
    <div>
      <h1>Dashboard</h1>
      <hr />
      <Outlet />
    </div>
  );
}

export default DashboardLayout;
