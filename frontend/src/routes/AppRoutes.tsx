import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Login/Login";
import Dashboard from "../pages/Dashboard/Dashboard";
import Bookings from "../pages/Bookings/Bookings";
import Vouchers from "../pages/Vouchers/Vouchers";
import Enquiries from "../pages/Enquiries/Enquiries";
import Tours from "../pages/Tours/Tours";
import Customers from "../pages/Customers/Customers";
import Payments from "../pages/Payments/Payments";
import Reports from "../pages/Reports/Reports";
import Settings from "../pages/Settings/Settings";

import AppLayout from "../components/layout/AppLayout/AppLayout";
import ProtectedRoute from "./ProtectedRoute";

export default function AppRoutes() {
  return (
    <Routes>

      {/* Public routes */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />

      {/* Protected routes */}
      <Route element={<ProtectedRoute />}>

        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/vouchers" element={<Vouchers />} />
          <Route path="/vouchers/:bookingId" element={<Vouchers />} />
          <Route path="/enquiries" element={<Enquiries />} />
          <Route path="/tours" element={<Tours />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
        </Route>

      </Route>

    </Routes>
  );
}