import {
  LayoutDashboard,
  CalendarDays,
  MessageSquareText,
  BriefcaseBusiness,
  Users,
  Ticket,
  CreditCard,
  BarChart3,
  Settings,
  Headphones,
} from "lucide-react";

import { NavLink } from "react-router-dom";

import logo from "../../../assets/logo/tropical-ceylon-logo.png";
// import logo2 from "../../../assets/images/tropical-ceylon-logo2.png";
import logo2 from "../../../assets/logo/tropical-ceylon-logo3.png";
import sidebarBg from "../../../assets/images/sidebar-image1.png";

import "./Sidebar.scss";

export default function Sidebar() {

    return (

        <aside className="sidebar">

            <img
                src={sidebarBg}
                className="sidebar-bg"
                alt=""
            />

            <div className="sidebar-content">

                <div className="logo">

                    <img src={logo2} alt="" />

                </div>

                <nav>

                    <NavLink to="/dashboard">
                        <LayoutDashboard size={20}/>
                        Dashboard
                    </NavLink>

                    <NavLink to="/bookings">
                        <CalendarDays size={20}/>
                        Bookings
                    </NavLink>

                    <NavLink to="/enquiries">
                        <MessageSquareText size={20}/>
                        Enquiries
                    </NavLink>

                    <NavLink to="/tours">
                        <BriefcaseBusiness size={20}/>
                        Tours
                    </NavLink>

                    <NavLink to="/customers">
                        <Users size={20}/>
                        Customers
                    </NavLink>

                    <NavLink to="/vouchers">
                        <Ticket size={20}/>
                        Vouchers
                    </NavLink>

                    <NavLink to="/payments">
                        <CreditCard size={20}/>
                        Payments
                    </NavLink>

                    <NavLink to="/reports">
                        <BarChart3 size={20}/>
                        Reports
                    </NavLink>

                    <NavLink to="/settings">
                        <Settings size={20}/>
                        Settings
                    </NavLink>

                </nav>

            </div>

            <div className="support">

              <div className="support-header">

                  <Headphones size={22} />

                  <div>

                      <h4>Need Help?</h4>

                      <p>We're here to assist you</p>

                  </div>

              </div>

              <button>

                  Contact Support

              </button>

          </div>

        </aside>

    )

}