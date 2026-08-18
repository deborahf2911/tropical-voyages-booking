import type { Booking } from "../../../types/Booking";

import voucherLogo from "../../../assets/images/voucher-logo.png";
import voucherWordmark from "../../../assets/images/voucher-wordmark.png";
import voucherFooterStrip from "../../../assets/images/voucher-footer-strip.png";
import {
  getNationalityName,
} from "../../../data/nationalities";

import "./PrintableVoucher.scss";

interface Props {
  booking: Booking;
  hotelBookingReference?: string;
}

export default function PrintableVoucher({
  booking,
}: Props) {
  const formatDate = (date: string) => {
    if (!date) return "-";

    return new Date(date)
      .toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
      .toUpperCase();
  };

  return (
    <div className="print-voucher">

      {/* HEADER */}

      <div className="official-voucher-header">

        <div className="official-brand-block">

          <div className="official-brand-row">

            <img
              src={voucherLogo}
              alt="Tropical Ceylon Voyages"
              className="official-logo"
            />

            <img
              src={voucherWordmark}
              alt="Tropical Ceylon Voyages"
              className="official-wordmark"
            />

          </div>

          <div className="official-company-info">

            <p>
              No.154/22, Poorwarama Road, Kirulapone, Colombo 05
            </p>

            <p>
              ops@tropicalceylonvoyages.com
              <span className="company-divider"> | </span>
              accounts@tropicalceylonvoyages.com
            </p>

            <p className="official-website">
              www.tropicalceylonvoyages.com
            </p>

          </div>

        </div>

        <div className="official-reg">
          Reg: PV00344668
        </div>

      </div>


      {/* TITLE */}

      <div className="official-title">
        RESERVATION VOUCHER
      </div>


      {/* BOOKING DETAILS */}

      <div className="official-details">

        <div className="official-row two-col">

          <div className="official-field">
            <span>TOUR ID:</span>
            <strong>{booking.bookingReference || "-"}</strong>
          </div>

          <div className="official-field">
            <span>NATIONALITY:</span>

            <strong>
              {booking.nationality
                ? getNationalityName(
                    booking.nationality
                  ).toUpperCase()
                : "-"}
            </strong>
          </div>

        </div>


        <div className="official-row">

          <div className="official-field full">
            <span>BOOKING NAME:</span>
            <strong>{booking.guestName || "-"}</strong>
          </div>

        </div>


        <div className="official-row pax-row">

          <div className="official-field">
            <span>NO.OF PAX:</span>
            <strong>{booking.pax || 0} PAX</strong>
          </div>

          <div className="official-field">
            <span>ADULTS:</span>
            <strong>{booking.adults || 0}</strong>
          </div>

          <div className="children-age-field">

            <div className="children-age-line">
              <span>CHILDREN:</span>
              <strong>{booking.children || 0}</strong>
            </div>

            <div className="children-age-line">
              <span>AGE:</span>
              <strong></strong>
            </div>

          </div>

        </div>


        <div className="official-row">

          <div className="official-field full">
            <span>HOTEL NAME:</span>

            <strong>
              {booking.hotelName || "-"}

              {booking.hotelBranch
                ? ` - ${booking.hotelBranch}`
                : ""}
            </strong>

          </div>

        </div>


        <div className="official-row two-col">

          <div className="official-field">
            <span>CHECK IN DATE:</span>
            <strong>{formatDate(booking.checkIn)}</strong>
          </div>

          <div className="official-field">
            <span>NO OF NIGHTS:</span>
            <strong>
              {String(booking.noOfNights || 0).padStart(2, "0")}
            </strong>
          </div>

        </div>


        <div className="official-row">

          <div className="official-field full">
            <span>CHECKOUT DATE:</span>
            <strong>{formatDate(booking.checkOut)}</strong>
          </div>

        </div>

      </div>


      {/* ROOM DETAILS */}

      <div className="official-section-heading">
        ROOM DETAILS
      </div>

      {/* EMPTY ROW UNDER ROOM DETAILS */}
      <div className="official-empty-row"></div>

      <table className="official-room-table">

        <thead>
          <tr>
            <th>ROOM TYPE</th>
            <th>MEAL BASIS</th>
            <th>OCCUPANCY</th>
            <th>NO OF ROOMS</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>{booking.roomType || "-"}</td>
            <td>{booking.mealPlan || "-"}</td>
            <td>{booking.roomType || "-"}</td>
            <td>{booking.noOfRooms || 0}</td>
          </tr>
        </tbody>

      </table>


      {/* EMPTY ROW BEFORE BILLING */}
      <div className="official-empty-row"></div>


      {/* BILLING */}

      <div className="official-section-heading">
        BILLING INSTRUCTIONS
      </div>

      <div className="official-billing">
        -
      </div>


      {/* SPECIAL REMARKS */}

      <div className="official-section-heading">
        SPECIAL REMARKS
      </div>

      <div className="official-special-bar">
        {booking.remarks || ""}
      </div>


      {/* CONFIRMATION */}

      <div className="official-confirmation">

        <p>
          Above arrangement is confirmed on the telephone by Ajav to Shaminthe
        </p>

        <p>
          Please copy the Performa Invoice to{" "}
          <strong>
            accounts@tropicalceylonvoyages.com
          </strong>
        </p>

      </div>


      {/* FOOTER STRIP */}

      <div className="official-footer-strip">

        <img
          src={voucherFooterStrip}
          alt=""
        />

      </div>

    </div>
  );
}