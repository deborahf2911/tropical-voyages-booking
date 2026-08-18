import { createContext, useContext, useState } from "react";
import type { Booking } from "../types/Booking";

interface BookingContextType {
  booking: Booking;
  setBooking: React.Dispatch<React.SetStateAction<Booking>>;
}

const BookingContext = createContext<BookingContextType | null>(null);

const emptyBooking: Booking = {
  bookingId: null,
  bookingReference: "",
  nationality: "",
  arrivalDate: "",
  departureDate: "",

  guestName: "",

  pax: 0,
  adults: 0,
  children: 0,

  flightDetails: "",
  // travelAgent: "",

  hotelId:null,
  hotelName: "",
  hotelAddress: "",
  hotelBranchId: null,
  hotelBranch: "",
  
  roomType: "",
  mealPlan: "",
  checkIn: "",
  checkOut: "",
  remarks: "",
  noOfNights: 0,
  noOfRooms: 0,
  travelAgentId: null,
  rating: 0
};

export function BookingProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [booking, setBooking] = useState(emptyBooking);

  return (
    <BookingContext.Provider value={{ booking, setBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);

  if (!context) {
    throw new Error("useBooking must be used inside BookingProvider");
  }

  return context;
}