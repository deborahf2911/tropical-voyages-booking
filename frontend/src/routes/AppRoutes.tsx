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
import BookingDetails from "../pages/BookingDetails/BookingDetails";

import AppLayout from "../components/layout/AppLayout/AppLayout";
import ProtectedRoute from "./ProtectedRoute";

import VoucherPrint from "../pages/VoucherPrint/VoucherPrint";

export default function AppRoutes() {
  return (
    <Routes>

      {/* =====================================================
          PUBLIC
      ===================================================== */}

      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      {/* =====================================================
          ELECTRON PRINT RENDERER
          No AppLayout
      ===================================================== */}

      <Route
        path="/voucher-print/:reservationId"
        element={<VoucherPrint />}
      />


      <Route
        path="/voucher-preview"
        element={<VoucherPrint />}
      />


      {/* =====================================================
          PROTECTED
      ===================================================== */}

      <Route element={<ProtectedRoute />}>

        {/* =====================================================
            NORMAL APPLICATION
        ===================================================== */}

        <Route element={<AppLayout />}>

          {/* DASHBOARD */}

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />


          {/* =================================================
              TOURS -> BOOKINGS
          ================================================= */}

          <Route
            path="/bookings"
            element={<Bookings />}
          />

          <Route path="/bookings/:bookingId" element={<BookingDetails />} />


          {/* =================================================
              TOURS -> SERVICES
          ================================================= */}

          <Route
            path="/tours/services/national-park-safaris"
            element={
              <Bookings
                serviceType="national-park-safaris"
              />
            }
          />

          <Route
            path="/tours/services/boat-rides"
            element={
              <Bookings
                serviceType="boat-rides"
              />
            }
          />

          <Route
            path="/tours/services/whale-watching"
            element={
              <Bookings
                serviceType="whale-watching"
              />
            }
          />

          <Route
            path="/tours/services/water-sports"
            element={
              <Bookings
                serviceType="water-sports"
              />
            }
          />


          {/* =================================================
              VOUCHERS
          ================================================= */}

          <Route
            path="/vouchers"
            element={<Vouchers />}
          />

          <Route
            path="/vouchers/:bookingId"
            element={<Vouchers />}
          />


          {/* =================================================
              OTHER PAGES
          ================================================= */}

          <Route
            path="/enquiries"
            element={<Enquiries />}
          />

          <Route
            path="/tours"
            element={<Tours />}
          />

          <Route
            path="/customers"
            element={<Customers />}
          />

          <Route
            path="/payments"
            element={<Payments />}
          />

          <Route
            path="/reports"
            element={<Reports />}
          />

          <Route
            path="/settings"
            element={<Settings />}
          />

        </Route>

      </Route>

    </Routes>
  );
}