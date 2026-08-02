import { Bell, Menu, ChevronDown } from "lucide-react";
import { useLocation } from "react-router-dom";

import "./Topbar.scss";

export default function Topbar() {

    const location = useLocation();

    const pageTitles: Record<string, string> = {
        "/dashboard": "Dashboard",
        "/bookings": "Send Voucher",
        "/enquiries": "Enquiries",
        "/tours": "Tours",
        "/customers": "Customers",
        "/vouchers": "Vouchers",
        "/payments": "Payments",
        "/reports": "Reports",
        "/settings": "Settings",
    };

    const title = pageTitles[location.pathname] || "";

    return (

        <header className="topbar">

            <div className="left">

                <Menu size={24} />

                <h1>{title}</h1>

            </div>

            <div className="right">

                <Bell size={21} />

                <div className="avatar"></div>

                <div>

                    <strong>Admin User</strong>

                    <span>Administrator</span>

                </div>

                <ChevronDown size={18} />

            </div>

        </header>

    );

}