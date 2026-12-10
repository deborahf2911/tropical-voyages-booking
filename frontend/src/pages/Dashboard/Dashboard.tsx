import "./Dashboard.scss";
import heroImage from "../../assets/images/hero-card.png";

import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import { getBookings } from "../../services/bookingService";
import { supabase } from "../../lib/supabase";

import { useAuth } from "../../context/AuthContext";

export default function Dashboard() {

  const navigate = useNavigate();

  const [bookings, setBookings] = useState<any[]>([]);
  const [userName, setUserName] = useState("");

  const { profile } = useAuth();

  useEffect(() => {
    loadBookings();
    loadUser();
  }, []);

  const loadBookings = async () => {
    try {
      const data = await getBookings();
      setBookings(data);
    } catch (error) {
      console.error("Failed to load bookings:", error);
    }
  };

  const loadUser = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setUserName("User");
      return;
    }

    // Google login normally provides full_name/name
    const name =
      profile?.first_name || "User";

    setUserName(name);
  };

  const formatDate = (date: string) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="dashboard-page">

      {/* HERO CARD */}

      <div className="hero-card">

        <img
          src={heroImage}
          alt="Tropical Ceylon Voyages"
          className="hero-bg"
        />

        <div className="hero-content">

          <span className="welcome">
            Welcome back,
          </span>

          <h1>
            {userName || "Loading..."}
          </h1>

          <p>
            Here's what's happening with your bookings today.
          </p>

          <button
            className="hero-btn"
            onClick={() =>
              navigate(
                "/bookings",
                {
                  state: {
                    newBooking: true,
                  },
                }
              )
            }
          >
            Create New Booking
          </button>

        </div>

      </div>


      {/* BOOKINGS TABLE */}

      <div className="bookings-table-card">

        <table>

          <thead>
            <tr>
              <th>Tour ID</th>
              <th>Booking Name</th>
              <th>Arrival Date</th>
              <th>Departure Date</th>
            </tr>
          </thead>

          <tbody>

            {bookings.map((booking) => (

              <tr
                key={booking.booking_id}
                onClick={() => navigate(`/bookings/${booking.booking_id}`)}
                style={{ cursor: "pointer" }}
              >

                <td>
                  {booking.booking_reference}
                </td>

                <td>
                  {booking.guest_name}
                </td>

                <td>
                  {formatDate(booking.arrival_date)}
                </td>

                <td>
                  {formatDate(booking.departure_date)}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}