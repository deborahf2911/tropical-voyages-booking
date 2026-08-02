import { useState } from "react";
import BookingForm from "../../components/bookings/BookingForm/BookingForm";
import VoucherPreview from "../../components/bookings/VoucherPreview/VoucherPreview";
import type { Booking } from "../../types/Booking";

import "./Bookings.scss";

export default function Bookings() {
  const [booking, setBooking] = useState<Booking>({
  bookingReference: "",
  nationality: "",
  arrivalDate: "",
  departureDate: "",
  guestName: "",

  pax: 0,
  adults: 0,
  children: 0,

  flightDetails: "",
  travelAgent: "",
});

  return (
    <div className="bookings-page">
      <BookingForm
        booking={booking}
        setBooking={setBooking}
      />

      <VoucherPreview
        booking={booking}
      />
    </div>
  );
}