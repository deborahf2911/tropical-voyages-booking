import { useState } from "react";
import BookingForm from "../../components/bookings/BookingForm/BookingForm";
import VoucherPreview from "../../components/bookings/VoucherPreview/VoucherPreview";
import type { Booking } from "../../types/Booking";
import { useBooking } from "../../context/BookingContext";

import "./Bookings.scss";

export default function Bookings() {
  const { booking, setBooking } = useBooking();
  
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