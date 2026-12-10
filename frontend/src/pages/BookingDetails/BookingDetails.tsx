import { useCallback, useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { getBookingById } from "../../services/bookingService";
import "./BookingDetails.scss";
import {
  getHotelReservationsByBookingId,
  cancelHotelReservation,
} from "../../services/hotelReservationService";
import VoucherList from "../../components/vouchers/VoucherList/VoucherList";
import VoucherModal from "../../components/vouchers/VoucherModal/VoucherModal";

interface BookingData {
  booking_id: number;
  booking_reference: string;
  guest_name: string;
  nationality: string | null;
  adults: number;
  children: number;
  arrival_date: string | null;
  departure_date: string | null;
  remarks: string | null;
  travel_agents?: {
    agent_name: string;
  } | null;
}

export default function BookingDetails() {
  const navigate = useNavigate();
  const location = useLocation();
  const { bookingId } = useParams<{ bookingId: string }>();

  const [booking, setBooking] = useState<BookingData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reservations, setReservations] = useState<any[]>([]);
  const [reservationsLoading, setReservationsLoading] = useState(true);
  const [selectedReservation, setSelectedReservation] = useState<any | null>(null);

  const handleAmendVoucher = (reservation: any) => {
    navigate(`/vouchers/${bookingId}`, {
        state: {
            amendReservationId: reservation.reservation_id,
        },
    });
  };

  const loadReservations = useCallback(async () => {
    if (!bookingId) return;

    try {
        setReservationsLoading(true);

        const data = await getHotelReservationsByBookingId(
        Number(bookingId)
        );

        setReservations(data);
    } catch (error) {
        console.error("Failed to load hotel vouchers:", error);
    } finally {
        setReservationsLoading(false);
    }
  }, [bookingId]);

  useEffect(() => {
    loadReservations();
  }, [loadReservations]);

  const handleOpenVoucher = (reservation: any) => {
    setSelectedReservation(reservation);
  };

  useEffect(() => {
    const state = location.state as {
      previewReservationId?: number;
    } | null;

    const previewReservationId = state?.previewReservationId;

    if (!previewReservationId || reservations.length === 0) {
      return;
    }

    const reservation = reservations.find(
      (item) =>
        item.reservation_id === previewReservationId
    );

    if (reservation) {
      setSelectedReservation(reservation);

      navigate(location.pathname, {
        replace: true,
        state: null,
      });
    }
  }, [reservations, location, navigate]);
  
  const handleCancelVoucher = async (reservation: any) => {
    const confirmed = window.confirm(
        "Are you sure you want to cancel this hotel voucher?"
    );

    if (!confirmed) return;

    try {
        await cancelHotelReservation(reservation.reservation_id);
        setSelectedReservation(null);
        await loadReservations();
    } catch (error) {
        console.error("Failed to cancel voucher:", error);
        alert("Failed to cancel the voucher. Please try again.");
    }
  };

  useEffect(() => {
    const loadBooking = async () => {
      if (!bookingId) {
        setError("Booking ID is missing.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const data = await getBookingById(Number(bookingId));
        setBooking(data);
      } catch (err) {
        console.error("Failed to load booking details:", err);
        setError("Unable to load this booking.");
      } finally {
        setLoading(false);
      }
    };

    loadBooking();
  }, [bookingId]);

  const formatDate = (date: string | null) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return <div className="booking-details-page">Loading booking...</div>;
  }

  if (error || !booking) {
    return (
      <div className="booking-details-page">
        <p>{error || "Booking not found."}</p>
      </div>
    );
  }

  return (
    <div className="booking-details-page">
      <div className="booking-details-header">
        <div>
          <h1>Booking Details</h1>
          <p>Booking Reference: {booking.booking_reference}</p>
        </div>
      </div>

      <section className="booking-details-card">
        <h2>Guest Information</h2>

        <div className="booking-details-grid">
          <div>
            <span>Guest Name</span>
            <strong>{booking.guest_name || "-"}</strong>
          </div>

          <div>
            <span>Nationality</span>
            <strong>{booking.nationality || "-"}</strong>
          </div>

          <div>
            <span>Travel Agent</span>
            <strong>{booking.travel_agents?.agent_name || "-"}</strong>
          </div>

          <div>
            <span>Adults</span>
            <strong>{booking.adults ?? 0}</strong>
          </div>

          <div>
            <span>Children</span>
            <strong>{booking.children ?? 0}</strong>
          </div>

          <div>
            <span>Arrival Date</span>
            <strong>{formatDate(booking.arrival_date)}</strong>
          </div>

          <div>
            <span>Departure Date</span>
            <strong>{formatDate(booking.departure_date)}</strong>
          </div>

          <div className="booking-details-full">
            <span>Special Requests / Notes</span>
            <strong>{booking.remarks || "-"}</strong>
          </div>
        </div>
      </section>

      <section className="booking-vouchers-section">
        <div className="booking-vouchers-header">
            <div>
                <h2>Vouchers</h2>
                    <p>All vouchers created for this booking.</p>
            </div>

            <button
            type="button"
            onClick={() => navigate(`/vouchers/${bookingId}`)}
            >
                + Create Another Voucher
            </button>
        </div>

        <VoucherList
            reservations={reservations}
            loading={reservationsLoading}
            onOpenVoucher={handleOpenVoucher}
        />  

        {selectedReservation && (
            <VoucherModal
                reservation={selectedReservation}
                onClose={() => setSelectedReservation(null)}
                onAmend={handleAmendVoucher}
                onCancel={handleCancelVoucher}
            />
        )}
      </section>
    </div>
  );
}