import {
  Eye,
  Hotel,
  CalendarDays,
} from "lucide-react";


interface VoucherListProps {
  reservations: any[];
  loading: boolean;
  onOpenVoucher: (reservation: any) => void;
}


export default function VoucherList({
  reservations,
  loading,
  onOpenVoucher,
}: VoucherListProps) {

  const formatDate = (date: string) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString(
      "en-GB",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };


  if (loading) {
    return (
      <div className="voucher-list-empty">
        Loading vouchers...
      </div>
    );
  }


  if (reservations.length === 0) {
    return (
      <div className="voucher-list-empty">
        <h3>No vouchers found</h3>

        <p>
          There are no hotel vouchers available
          for this booking yet.
        </p>
      </div>
    );
  }


  return (
    <div className="voucher-list-table-wrapper">

      <table className="voucher-list-table">

        <thead>
          <tr>
            <th>Voucher</th>
            <th>Booking</th>
            <th>Guest</th>
            <th>Hotel</th>
            <th>Stay</th>
            <th>Status</th>
            <th />
          </tr>
        </thead>


        <tbody>

          {reservations.map((reservation) => {

            const hotelName =
              reservation.hotels?.hotel_name ||
              "-";

            const branchName =
              reservation.hotel_branches?.branch_name ||
              "";

            const hotelDisplay =
              branchName
                ? `${hotelName} - ${branchName}`
                : hotelName;

            const status =
              reservation.status || "active";


            return (
              <tr
                key={reservation.reservation_id}
                onClick={() =>
                  onOpenVoucher(reservation)
                }
              >

                <td>
                  <strong>
                    {reservation.hotel_booking_reference ||
                      `HV-${String(
                        reservation.reservation_id
                      ).padStart(5, "0")}`}
                  </strong>
                </td>


                <td>
                  {reservation.amendment_reference ||
                    reservation.bookings?.booking_reference ||
                    "-"}
                </td>


                <td>
                  {reservation.bookings
                    ?.guest_name || "-"}
                </td>


                <td>
                  <div className="voucher-list-hotel">
                    <Hotel size={17} />

                    <span>
                      {hotelDisplay}
                    </span>
                  </div>
                </td>


                <td>
                  <div className="voucher-list-dates">
                    <CalendarDays size={17} />

                    <span>
                      {formatDate(
                        reservation.check_in
                      )}

                      {" — "}

                      {formatDate(
                        reservation.check_out
                      )}
                    </span>
                  </div>
                </td>


                <td>
                  <span
                    className={
                      status === "cancelled"
                        ? "voucher-status cancelled"
                        : "voucher-status active"
                    }
                  >
                    {status === "cancelled"
                      ? "Cancelled"
                      : "Active"}
                  </span>
                </td>


                <td>
                  <button
                    type="button"
                    className="voucher-view-btn"
                    onClick={(event) => {
                      event.stopPropagation();

                      onOpenVoucher(
                        reservation
                      );
                    }}
                  >
                    <Eye size={18} />

                    View
                  </button>
                </td>

              </tr>
            );
          })}

        </tbody>

      </table>

    </div>
  );
}