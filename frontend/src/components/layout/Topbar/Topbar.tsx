import {
  Bell,
  Menu,
  ChevronDown,
  UserCircle2,
  LogOut,
} from "lucide-react";

import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

import { signOut } from "../../../services/authService";
import { supabase } from "../../../lib/supabase";

import { useAuth } from "../../../context/AuthContext";

import "./Topbar.scss";

export default function Topbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [profileOpen, setProfileOpen] = useState(false);
  const [userName, setUserName] = useState("User");
  const [userEmail, setUserEmail] = useState("");

  const { user, profile } = useAuth();

  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadUser = async () => {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error) {
        console.error("Failed to load user:", error);
        return;
      }

      if (!user) return;

      setUserEmail(user.email ?? "");

      const metadataName =
        user.user_metadata?.full_name ||
        user.user_metadata?.name;


      if (metadataName) {
        setUserName(metadataName);
      } else if (user.email) {
        setUserName(
          user.email
            .split("@")[0]
            .replace(/[._-]/g, " ")
        );
      }
    };

    loadUser();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  const handleLogout = async () => {
    try {
      await signOut();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const pageTitles: Record<string, string> = {
    "/dashboard": "Dashboard",
    "/bookings": "Send Voucher",
    "/vouchers": "Send Voucher to Hotel",
    "/customers": "Customers",
    "/reports": "Reports",
    "/payments": "Payments",
    "/tours": "Tours",
    "/settings": "Settings",
    "/enquiries": "Enquiries",
  };

  return (
    <header className="topbar">
      <div className="wave"></div>

      <div className="left">
        <button className="menu-btn">
          <Menu size={28} />
        </button>

        <h1>{pageTitles[location.pathname]}</h1>
      </div>

      <div className="right">
        <button className="bell">
          <Bell size={21} />
        </button>

        <div
          className="profile-wrapper"
          ref={profileRef}
        >
          <div
            className="profile"
            onClick={() =>
              setProfileOpen((prev) => !prev)
            }
          >
            <UserCircle2 size={44} />

            <div className="profile-info">
              <strong>{profile?.username || userName} </strong>
              <span>{userEmail}</span>
            </div>

            <ChevronDown
              size={18}
              className={`profile-chevron ${
                profileOpen ? "open" : ""
              }`}
            />
          </div>

          {profileOpen && (
            <div className="profile-dropdown">

                <div className="profile-dropdown-user">
                <div className="dropdown-avatar">
                    <UserCircle2 size={34} />
                </div>

                {/* <div className="dropdown-user-text">
                    <strong>{userName}</strong>
                    <span>{userEmail}</span>
                </div> */}
                <div className="dropdown-user-text">
                    <strong>{profile?.first_name} {profile?.last_name}</strong>
                    <span>{userEmail}</span>
                </div>
                </div>

                <div className="profile-dropdown-divider" />

                <button
                className="logout-option"
                onClick={handleLogout}
                >
                <div className="logout-icon">
                    <LogOut size={18} />
                </div>

                <div className="logout-text">
                    <strong>Logout</strong>
                    <span>Sign out of your account</span>
                </div>
                </button>

            </div>
            )}
        </div>
      </div>
    </header>
  );
}