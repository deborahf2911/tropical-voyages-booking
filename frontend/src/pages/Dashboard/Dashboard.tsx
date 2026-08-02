import "./Dashboard.scss";

export default function Dashboard() {
  return (
    <div className="dashboard">

      <div className="page-header">

        

      </div>

      <div className="dashboard-card">

        <div className="card-header">

          <h3>Recent Bookings</h3>

        </div>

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

              <td colSpan={4}>

                No bookings available.

              </td>

            </tr>

          </tbody>

        </table>

      </div>

    </div>
  );
}