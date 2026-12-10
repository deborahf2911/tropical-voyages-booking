import type { Booking } from "../../../types/Booking";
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
  MapPin,
  Building2,
  ClipboardList,
} from "lucide-react";

import "./VoucherPreview.scss";

interface Props {
  booking: Booking;
}

export default function VoucherPreview({ booking }: Props) {
  const [travelAgentName, setTravelAgentName] = useState("");

  const serviceType = booking.serviceType ?? "hotel";
  const isHotel = serviceType === "hotel";
  const isSafari = serviceType === "national-park-safaris";

  const serviceTitle: Record<string, string> = {
    hotel: "Hotel Voucher",
    "national-park-safaris": "Safari Voucher",
    "boat-rides": "Boat Rides Voucher",
    "whale-watching": "Whale Watching Voucher",
    "water-sports": "Water Sports Voucher",
  };

  const serviceName = isSafari
    ? booking.nationalParkName
    : booking.serviceProvider;

  const isVoucherReady = Boolean(
    booking.bookingReference &&
      booking.guestName.trim() &&
      booking.adults > 0 &&
      (
        isHotel
          ? booking.nationality &&
            booking.arrivalDate &&
            booking.departureDate
          : booking.serviceDate && serviceName.trim()
      )
  );

  const formatDate = (date: string) => {
    if (!date) return "-";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  useEffect(() => {
    let cancelled = false;

    async function loadTravelAgent() {
      if (!isHotel || !booking.travelAgentId) {
        setTravelAgentName("");
        return;
      }

      try {
        const agent = await getTravelAgentById(booking.travelAgentId);

        if (!cancelled) {
          setTravelAgentName(agent?.agent_name || "");
        }
      } catch (error) {
        console.error("Failed to load travel agent:", error);

        if (!cancelled) {
          setTravelAgentName("");
        }
      }
    }

    loadTravelAgent();

    return () => {
      cancelled = true;
    };
  }, [booking.travelAgentId, isHotel]);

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
                  <UserRound className="info-icon" size={22} />

                  <div>
                    <span>Guest Name</span>
                    <strong>{booking.guestName}</strong>
                  </div>
                </div>

                <div className="info-row">
                  <CalendarDays className="info-icon" size={22} />

                  <div>
                    <span>{isHotel ? "Arrival Date" : isSafari ? "Safari Date" : "Service Date"}</span>
                    <strong>
                      {formatDate(
                        isHotel ? booking.arrivalDate : booking.serviceDate
                      )}
                    </strong>
                  </div>
                </div>

                <div className="info-row">
                  <Users className="info-icon" size={22} />

                  <div>
                    <span>No. of Pax</span>

                    <strong>
                      {booking.adults} Adult{booking.adults !== 1 ? "s" : ""}
                      {booking.children > 0 &&
                        `, ${booking.children} ${
                          booking.children !== 1 ? "Children" : "Child"
                        }`}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="info-divider" />

              <div className="info-column">
                {isHotel ? (
                  <>
                    <div className="info-row">
                      <Globe className="info-icon" size={22} />

                      <div>
                        <span>Nationality</span>
                        <strong>{booking.nationality}</strong>
                      </div>
                    </div>

                    <div className="info-row">
                      <CalendarDays className="info-icon" size={22} />

                      <div>
                        <span>Departure Date</span>
                        <strong>{formatDate(booking.departureDate)}</strong>
                      </div>
                    </div>

                    <div className="info-row">
                      <UserRound className="info-icon" size={22} />

                      <div>
                        <span>Travel Agent</span>
                        <strong>{travelAgentName || "-"}</strong>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="info-row">
                    {isSafari ? (
                      <MapPin className="info-icon" size={22} />
                    ) : (
                      <Building2 className="info-icon" size={22} />
                    )}

                    <div>
                      <span>
                        {isSafari ? "National Park Name" : "Service Provider"}
                      </span>

                      <strong>{serviceName}</strong>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flight-box">
              <div className="flight-header">
                {isHotel ? (
                  <Plane className="info-icon" size={22} />
                ) : (
                  <ClipboardList className="info-icon" size={22} />
                )}

                <span>
                  {isHotel ? "Flight Details" : "Billing Instructions"}
                </span>
              </div>

              <p className="flight-text">
                {isHotel
                  ? booking.flightDetails || "No flight details provided"
                  : booking.billingInstructions || "No billing instructions provided"}
              </p>
            </div>
          </div>

          <div className="voucher-bottom">
            <img src={voucherBottom} alt="" />
          </div>
        </div>
      ) : (
        <div className="voucher-placeholder">
          <h3>{serviceTitle[serviceType] ?? "Voucher Preview"}</h3>

          <p>
            {isHotel
              ? "Complete the guest details, nationality and arrival/departure dates to preview the hotel voucher."
              : `Complete the guest details, ${
                  isSafari ? "national park name" : "service provider"
                } and service date to preview the voucher.`}
          </p>
        </div>
      )}
    </div>
  );
}