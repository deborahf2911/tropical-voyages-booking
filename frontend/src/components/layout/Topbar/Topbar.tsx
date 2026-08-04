import {
  Bell,
  Menu,
  ChevronDown,
  UserCircle2,
} from "lucide-react";

import { useLocation } from "react-router-dom";

import "./Topbar.scss";

export default function Topbar() {

    const location = useLocation();

    const pageTitles: Record<string,string> = {

        "/dashboard":"Dashboard",
        "/bookings":"Send Voucher",
        "/vouchers":"Send Voucher to Hotel",
        "/customers":"Customers",
        "/reports":"Reports",
        "/payments":"Payments",
        "/tours":"Tours",
        "/settings":"Settings",
        "/enquiries":"Enquiries",

    };

    return (

        <header className="topbar">

            <div className="wave"></div>

            <div className="left">

                <button className="menu-btn">

                    <Menu size={28}/>

                </button>

                <h1>

                    {pageTitles[location.pathname]}

                </h1>

            </div>

            <div className="right">

                <button className="bell">

                    <Bell size={21}/>

                </button>

                <div className="profile">

                    <UserCircle2 size={44}/>

                    <div>

                        <strong>Admin User</strong>

                        <span>Administrator</span>

                    </div>

                    <ChevronDown size={18}/>

                </div>

            </div>

        </header>

    );

}