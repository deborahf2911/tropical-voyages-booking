import type { Booking } from "../../../types/Booking";

import voucherLogo from "../../../assets/images/voucher-logo.png";
import voucherWordmark from "../../../assets/images/voucher-wordmark.png";
import receiptBg from "../../../assets/images/receipt-bg.png";

import { getNationalityName } from "../../../data/nationalities";

import "./PrintableVoucher.scss";

interface Props {
  booking: Booking;
  hotelBookingReference?: string;
  amendmentReference?: string;
  amendmentReason?: string;
}

export default function PrintableVoucher({
  booking,
  amendmentReference,
  amendmentReason,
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


  /* =========================================================
     VOUCHER TITLE
     ========================================================= */

  const getVoucherTitle = () => {
    switch (booking.serviceType) {

      case "national-park-safaris":
        return "SAFARI VOUCHER";

      case "boat-rides":
        return "BOAT RIDES VOUCHER";

      case "whale-watching":
        return "WHALE WATCHING VOUCHER";

      case "water-sports":
        return "WATER SPORTS VOUCHER";

      default:
        return "RESERVATION VOUCHER";
    }
  };


  return (
    <div className="print-voucher">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className="voucher-header">

        <div className="voucher-brand-row">

          <img
            src={voucherLogo}
            alt="Tropical Ceylon Voyages"
            className="voucher-logo"
          />

          <img
            src={voucherWordmark}
            alt="Tropical Ceylon Voyages"
            className="voucher-wordmark"
          />

        </div>


        <div className="voucher-company-info">

          <p>
            No.154/22, Poorwarama Road, Kirulapone, Colombo 05
          </p>

          <p>
            ops@tropicalceylonvoyages.com
            <span> | </span>
            accounts@tropicalceylonvoyages.com
          </p>

          <p className="voucher-website">
            www.tropicalceylonvoyages.com
          </p>

        </div>


        <div className="voucher-registration">
          Reg: PV00344668
        </div>

      </header>


      {/* =====================================================
          TITLE
      ===================================================== */}

      <div className="voucher-title">
        {getVoucherTitle()}
      </div>


      {/* =====================================================
          BOOKING DETAILS
      ===================================================== */}

      <section className="voucher-details">

        <div className="detail-row detail-two-column">

          <div className="detail-field">
            <span>TOUR ID:</span>

            <strong>
              {amendmentReference || booking.bookingReference || "-"}
            </strong>
          </div>


          <div className="detail-field">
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


        <div className="detail-row">

          <div className="detail-field detail-full">
            <span>BOOKING NAME:</span>

            <strong>
              {booking.guestName || "-"}
            </strong>
          </div>

        </div>


        <div className="detail-row pax-row">

          <div className="detail-field">
            <span>NO.OF PAX:</span>

            <strong>
              {booking.pax || 0} PAX
            </strong>
          </div>


          <div className="detail-field">
            <span>ADULTS:</span>

            <strong>
              {booking.adults || 0}
            </strong>
          </div>


          <div className="children-details">

            <div>
              <span>CHILDREN:</span>

              <strong>
                {booking.children || 0}
              </strong>
            </div>

            <div>
              <span>AGE:</span>
              <strong></strong>
            </div>

          </div>

        </div>


        <div className="detail-row">

          <div className="detail-field detail-full">
            <span>HOTEL NAME:</span>

            <strong>
              {booking.hotelName || "-"}

              {booking.hotelBranch
                ? ` - ${booking.hotelBranch}`
                : ""}
            </strong>
          </div>

        </div>


        <div className="detail-row detail-two-column">

          <div className="detail-field">
            <span>CHECK IN DATE:</span>

            <strong>
              {formatDate(booking.checkIn)}
            </strong>
          </div>


          <div className="detail-field">
            <span>NO OF NIGHTS:</span>

            <strong>
              {String(
                booking.noOfNights || 0
              ).padStart(2, "0")}
            </strong>
          </div>

        </div>


        <div className="detail-row">

          <div className="detail-field detail-full">
            <span>CHECKOUT DATE:</span>

            <strong>
              {formatDate(booking.checkOut)}
            </strong>
          </div>

        </div>

      </section>


      {/* =====================================================
          ROOM DETAILS
      ===================================================== */}

      <section className="voucher-section room-section">

        <div className="voucher-section-title">
          ROOM DETAILS
        </div>

        <div className="voucher-blank-row" />


        <table className="room-table">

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

              <td>
                {booking.roomType || "-"}
              </td>

              <td>
                {booking.mealPlan || "-"}
              </td>

              <td>
                {booking.roomType || "-"}
              </td>

              <td>
                {booking.noOfRooms || 0}
              </td>

            </tr>
          </tbody>

        </table>


        <div className="voucher-blank-row" />

      </section>


      {/* =====================================================
          BILLING
      ===================================================== */}

      <section className="voucher-section billing-section">

        <div className="voucher-section-title">
          BILLING INSTRUCTIONS
        </div>

        <div
          className="billing-content"
          style={{ whiteSpace: "pre-wrap" }}
        >
          {booking.billingInstructions?.trim() || "-"}
        </div>

      </section>


      {amendmentReason?.trim() && (
        <section className="voucher-section amendment-section">
          <div className="voucher-section-title">
            REASON FOR AMENDMENT
          </div>

          <div
            className="amendment-content"
            style={{ whiteSpace: "pre-wrap" }}
          >
            {amendmentReason.trim()}
          </div>
        </section>
      )}


      {/* =====================================================
          SPECIAL REMARKS
      ===================================================== */}

      <section className="voucher-section remarks-section">

        <div className="voucher-section-title">
          SPECIAL REMARKS
        </div>

        <div
          className="remarks-content"
          style={{ whiteSpace: "pre-wrap" }}
        >
          {booking.hotelSpecialRequests?.trim() || ""}
        </div>

      </section>


      {/* =====================================================
          CONFIRMATION + SCENIC BACKGROUND
      ===================================================== */}

      <section className="voucher-confirmation-background">

        <img
          src={receiptBg}
          alt=""
          className="voucher-confirmation-bg-image"
        />

        <div className="voucher-confirmation">

          <p>
            Above arrangement is confirmed on the telephone
            by Ajav to Shaminthe
          </p>

          <p>
            Please copy the Performa Invoice to{" "}
            <strong>
              accounts@tropicalceylonvoyages.com
            </strong>
          </p>

        </div>

      </section>

    </div>
  );
}