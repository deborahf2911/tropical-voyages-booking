import "./Dashboard.scss";
import { Search, Filter } from "lucide-react";
import heroImage from "../../assets/images/hero-card.png";
import { useNavigate } from "react-router-dom";


export default function Dashboard() {
  
  const navigate = useNavigate();

  return (
    <div className="dashboard-page">

      <div className="hero-card">
        <img
          src={heroImage}
          alt="Card image"
          className="hero-bg"
        />

        <div className="hero-content">
          <span className="welcome">Welcome back,</span>

          <h1>Admin User</h1>

          <p>
            Here's what's happening with your bookings today.
          </p>

          <button className="hero-btn">
            Create New Booking
          </button>
        </div>
      </div>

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

            <tr>

              <td>TCV-UK-234356</td>

              <td>Debz</td>

              <td>30 Jul 2026</td>

              <td>18 Aug 2026</td>

            </tr>

            <tr>

              <td>TCV-IN-214563</td>

              <td>John Smith</td>

              <td>12 Aug 2026</td>

              <td>20 Aug 2026</td>

            </tr>

            <tr>

              <td>TCV-AU-562114</td>

              <td>Emily Brown</td>

              <td>22 Aug 2026</td>

              <td>28 Aug 2026</td>

            </tr>

          </tbody>

        </table>

      </div>

    </div>
  );
}