import type { Booking } from "../../../types/Booking";
import logo from "../../../assets/images/tropical-ceylon-logo.png";
import voucherImage from "../../../assets/images/voucher-image.jpg";
import { Eye } from "lucide-react";

import "./VoucherPreview.scss";

interface Props {
  booking: Booking;
}

export default function VoucherPreview({ booking }: Props) {
    const isVoucherReady =
        booking.bookingReference &&
        booking.guestName &&
        booking.nationality &&
        booking.arrivalDate &&
        booking.departureDate &&
        booking.adults > 0;

    const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
    return (
        <div className="preview-card">
        <div className="preview-title">
            <div className="preview-icon">
                <Eye size={18} />
            </div>

            <h2>Voucher Preview</h2>
        </div>

        {isVoucherReady ? (

        <div className="voucher-paper">

            <div className="voucher-top">

                <div className="voucher-logo">
                    <img src={voucherImage} alt="Tropical Ceylon Voyages" />
                </div>

                <div className="voucher-title">
                    <h1>TRAVEL VOUCHER</h1>

                    <div className="voucher-number">
                        {booking.bookingReference || "TCV-IN-000001"}
                    </div>
                </div>

            </div>

            <div className="voucher-content">

                <div className="voucher-left">

                    <div className="info-grid">

                        <div className="info-block">
                            <label>Guest Name</label>
                            <h3>{booking.guestName}</h3>
                        </div>

                        <div className="info-block">
                            <label>Nationality</label>
                            <h3>{booking.nationality}</h3>
                        </div>

                        <div className="info-block">
                            <label>Arrival Date</label>
                            <h3>{formatDate(booking.arrivalDate)}</h3>
                        </div>

                        <div className="info-block">
                            <label>Departure Date</label>
                            <h3>{formatDate(booking.departureDate)}</h3>
                        </div>

                    
                        <div className="info-block">
                            <label>No. of Pax</label>

                            <h3>
                                {[
                                    booking.adults > 0 &&
                                        `${booking.adults} Adult${booking.adults > 1 ? "s" : ""}`,
                                    booking.children > 0 &&
                                        `${booking.children} ${booking.children === 1 ? "Child" : "Children"}`
                                ]
                                    .filter(Boolean)
                                    .join(", ") || "-"}
                            </h3>

                        </div>

                        <div className="info-block">
                            <label>Travel Agent</label>
                            <h3>{booking.travelAgent}</h3>
                        </div>

                    </div>

                    <div className="flight-box">
                        <label>Flight Details</label>

                        <p>
                            {booking.flightDetails}
                        </p>
                    </div>

                </div>

                <div className="voucher-image">

                    <img
                        src={voucherImage}
                        alt=""
                    />

                </div>

            </div>

            <div className="voucher-footer">

                <div>
                    Thank you for choosing Tropical Ceylon Voyages.
                    <br />
                    We look forward to welcoming you!
                </div>

                <span>
                    www.tropicalceylonvoyages.com
                </span>

            </div>

        </div>

        ) : (

        <div className="voucher-placeholder">

            <h3>Voucher Preview</h3>

            <p>
                Fill in the booking details to generate the hotel voucher.
            </p>

        </div>


        )}
        </div>
    );
}