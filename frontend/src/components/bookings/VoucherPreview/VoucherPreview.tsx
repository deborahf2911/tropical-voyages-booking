import type { Booking } from "../../../types/Booking";
// import voucherImage from "../../../assets/images/voucher-image.jpg";
import voucherTopBg from "../../../assets/images/voucher-top-bg.png";
import voucherBottom from "../../../assets/images/voucher-bottom-image.png";
import { useEffect, useState } from "react";
import { getTravelAgentById } from "../../../services/travelAgentService";

import {
  Eye,
  UserRound,
  Globe,
  CalendarDays,
  Users,
  Plane,
} from "lucide-react";

import "./VoucherPreview.scss";

interface Props {
  booking: Booking;
}

export default function VoucherPreview({ booking }: Props) {
    const [travelAgentName, setTravelAgentName] = useState("");


    const isVoucherReady =
        booking.bookingReference &&
        booking.guestName &&
        booking.nationality &&
        booking.arrivalDate &&
        booking.departureDate &&
        booking.adults > 0;

    const formatDate = (date: string) => {
        if (!date) return "-";

        return new Date(date).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    useEffect(() => {
    async function loadTravelAgent() {
        if (!booking.travelAgentId) {
        setTravelAgentName("");
        return;
        }

        const agent = await getTravelAgentById(
        booking.travelAgentId
        );

        setTravelAgentName(agent?.agent_name || "");
    }

    loadTravelAgent();
    }, [booking.travelAgentId]);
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

            <div className="voucher-header">

                <img
                    src={voucherTopBg}
                    alt=""
                    className="voucher-header-bg"
                />

                <div className="voucher-ref">
                    {booking.bookingReference}
                </div>

            </div>

            <div className="voucher-content">

                <div className="info-grid">

                    <div className="info-column">

                    <div className="info-row">
                        <UserRound className="info-icon" size={22}/>
                        <div>
                        <span>Guest Name</span>
                        <strong>{booking.guestName}</strong>
                        </div>
                    </div>

                    <div className="info-row">
                        <CalendarDays className="info-icon" size={22}/>
                        <div>
                        <span>Arrival Date</span>
                        <strong>{formatDate(booking.arrivalDate)}</strong>
                        </div>
                    </div>

                    <div className="info-row">
                        <Users className="info-icon" size={22}/>
                        <div>
                        <span>No. of Pax</span>
                        <strong>
                            {booking.adults} Adult{booking.adults > 1 ? "s" : ""}
                            {booking.children > 0 &&
                            `, ${booking.children} ${booking.children > 1 ? "Children" : "Child"}`
                            }
                        </strong>
                        </div>
                    </div>

                    </div>

                    <div className="info-divider"/>

                    <div className="info-column">

                    <div className="info-row">
                        <Globe className="info-icon" size={22}/>
                        <div>
                        <span>Nationality</span>
                        <strong>{booking.nationality}</strong>
                        </div>
                    </div>

                    <div className="info-row">
                        <CalendarDays className="info-icon" size={22}/>
                        <div>
                        <span>Departure Date</span>
                        <strong>{formatDate(booking.departureDate)}</strong>
                        </div>
                    </div>

                    <div className="info-row">
                        <UserRound className="info-icon" size={22}/>
                        <div>
                        <span>Travel Agent</span>
                        <strong>{travelAgentName || "-"}</strong>
                        </div>
                    </div>

                    </div>

                </div>

                <div className="flight-box">
                    <div className="flight-header">
                    <Plane className="info-icon" size={22}/>
                    <span>Flight Details</span>
                    </div>

                    <p className="flight-text">
                    {booking.flightDetails || "No flight details provided"}
                    </p>
                </div>

                </div>

            <div className="voucher-bottom">

                <img
                    src={voucherBottom}
                    alt=""
                />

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