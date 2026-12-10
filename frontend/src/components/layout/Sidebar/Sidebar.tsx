import { useState } from "react";

import {
  LayoutDashboard,
  BriefcaseBusiness,
  Users,
  Ticket,
  CreditCard,
  BarChart3,
  Settings,
  Headphones,
  ChevronDown,
  ChevronRight,
  CalendarDays,
  Layers3,
  Trees,
  ShipWheel,
  Waves,
  PersonStanding,
} from "lucide-react";

import {
  NavLink,
  useLocation,
} from "react-router-dom";

import logo2 from "../../../assets/logo/tropical-ceylon-logo3.png";
import sidebarBg from "../../../assets/images/sidebar-image1.png";

import "./Sidebar.scss";

export default function Sidebar() {
  const location = useLocation();

  const isToursRoute =
    location.pathname.startsWith("/tours") ||
    location.pathname.startsWith("/bookings");

  const isServicesRoute =
    location.pathname.startsWith("/tours/services");

  const [toursOpen, setToursOpen] = useState(isToursRoute);
  const [servicesOpen, setServicesOpen] =
    useState(isServicesRoute);

  return (
    <aside className="sidebar">
      <img
        src={sidebarBg}
        className="sidebar-bg"
        alt=""
      />

      <div className="sidebar-content">
        <div className="logo">
          <img
            src={logo2}
            alt="Tropical Ceylon Voyages"
          />
        </div>

        <nav>
          <NavLink to="/dashboard">
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </NavLink>

          {/* =================================================
              TOURS
          ================================================= */}

          <div className="sidebar-menu-group">
            <button
              type="button"
              className={`sidebar-parent-btn ${
                isToursRoute ? "active-parent" : ""
              }`}
              onClick={() =>
                setToursOpen((current) => !current)
              }
            >
              <div className="sidebar-parent-left">
                <BriefcaseBusiness size={20} />
                <span>Tours</span>
              </div>

              {toursOpen ? (
                <ChevronDown
                  size={18}
                  className="menu-chevron"
                />
              ) : (
                <ChevronRight
                  size={18}
                  className="menu-chevron"
                />
              )}
            </button>

            {toursOpen && (
              <div className="sidebar-submenu">
                {/* BOOKINGS */}

                <NavLink
                  to="/bookings"
                  className="sidebar-submenu-link"
                >
                  <CalendarDays size={18} />
                  <span>Bookings</span>
                </NavLink>

                {/* SERVICES */}

                <button
                  type="button"
                  className={`sidebar-submenu-parent ${
                    isServicesRoute
                      ? "active-submenu-parent"
                      : ""
                  }`}
                  onClick={() =>
                    setServicesOpen(
                      (current) => !current
                    )
                  }
                >
                  <div className="sidebar-parent-left">
                    <Layers3 size={18} />
                    <span>Services</span>
                  </div>

                  {servicesOpen ? (
                    <ChevronDown
                      size={16}
                      className="menu-chevron"
                    />
                  ) : (
                    <ChevronRight
                      size={16}
                      className="menu-chevron"
                    />
                  )}
                </button>

                {servicesOpen && (
                  <div className="sidebar-service-submenu">
                    <NavLink
                      to="/tours/services/national-park-safaris"
                      className="sidebar-service-link"
                    >
                      <Trees size={16} />

                      <span>
                        National Park Safaris
                      </span>
                    </NavLink>

                    <NavLink
                      to="/tours/services/boat-rides"
                      className="sidebar-service-link"
                    >
                      <ShipWheel size={16} />

                      <span>
                        River Boat Safari
                      </span>
                    </NavLink>

                    <NavLink
                      to="/tours/services/whale-watching"
                      className="sidebar-service-link"
                    >
                      <Waves size={16} />

                      <span>
                        Whale Watching
                      </span>
                    </NavLink>

                    <NavLink
                      to="/tours/services/water-sports"
                      className="sidebar-service-link"
                    >
                      <PersonStanding size={16} />

                      <span>
                        Water Sports
                      </span>
                    </NavLink>
                  </div>
                )}
              </div>
            )}
          </div>

          <NavLink to="/customers">
            <Users size={20} />
            <span>Customers</span>
          </NavLink>

          <NavLink to="/vouchers">
            <Ticket size={20} />
            <span>Vouchers</span>
          </NavLink>

          <NavLink to="/payments">
            <CreditCard size={20} />
            <span>Payments</span>
          </NavLink>

          <NavLink to="/reports">
            <BarChart3 size={20} />
            <span>Reports</span>
          </NavLink>

          <NavLink to="/settings">
            <Settings size={20} />
            <span>Settings</span>
          </NavLink>
        </nav>
      </div>

      <div className="support">
        <div className="support-header">
          <Headphones size={22} />

          <div>
            <h4>Need Help?</h4>

            <p>
              We're here to assist you
            </p>
          </div>
        </div>

        <button>
          Contact Support
        </button>
      </div>
    </aside>
  );
}