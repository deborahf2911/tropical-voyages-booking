import { Outlet } from "react-router-dom";
import Sidebar from "../Sidebar/Sidebar";
import Topbar from "../Topbar/Topbar";
import "./AppLayout.scss";

export default function AppLayout() {
  return (
    <div className="layout">

      <Sidebar />

      <div className="layout-right">

        <Topbar />

        <main className="page">

          <Outlet />

        </main>

      </div>

    </div>
  );
}