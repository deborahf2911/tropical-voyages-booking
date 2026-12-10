import {
  createContext,
  useContext,
  useState,
} from "react";

import type { Booking, ServiceType } from "../types/Booking";

/* =========================================================
   TYPES
   ========================================================= */

interface BookingContextType {
  booking: Booking;

  setBooking: React.Dispatch<
    React.SetStateAction<Booking>
  >;

  getServiceRemarks: (serviceType: ServiceType) => string;

  setServiceRemarks: (
    serviceType: ServiceType,
    remarks: string
  ) => void;

  getServiceBillingInstructions: (
    serviceType: ServiceType
  ) => string;

  setServiceBillingInstructions: (
    serviceType: ServiceType,
    instructions: string
  ) => void;
}

/* =========================================================
   EMPTY BOOKING
   ========================================================= */

export function createEmptyBooking(): Booking {
  return {
    bookingId: null,
    bookingReference: "",
    nationality: "",
    arrivalDate: "",
    departureDate: "",
    guestName: "",
    serviceType: undefined,

    serviceDate: "",
    nationalParkName: "",
    serviceProvider: "",
    billingInstructions: "",

    pax: 0,
    adults: 0,
    children: 0,

    flightDetails: "",

    hotelId: null,
    hotelName: "",
    hotelBranchId: null,
    hotelBranch: "",
    hotelAddress: "",
    hotelSpecialRequests: "",

    roomType: "",
    mealPlan: "",
    checkIn: "",
    checkOut: "",

    remarks: "",

    noOfNights: 0,
    noOfRooms: 0,

    travelAgentId: null,
    rating: 0,

    serviceRemarks: {},
    serviceBillingInstructions: {},
    serviceDates: {},
    serviceProviders: {},
  };
}

/* =========================================================
   CONTEXT
   ========================================================= */

const BookingContext =
  createContext<BookingContextType | null>(null);

/* =========================================================
   PROVIDER
   ========================================================= */

export function BookingProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [booking, setBooking] = useState<Booking>(
    createEmptyBooking
  );

  const getServiceRemarks = (
    serviceType: ServiceType
  ) => booking.serviceRemarks?.[serviceType] ?? "";

  const setServiceRemarks = (
    serviceType: ServiceType,
    remarks: string
  ) => {
    setBooking((prev) => ({
      ...prev,
      serviceRemarks: {
        ...prev.serviceRemarks,
        [serviceType]: remarks,
      },
    }));
  };

  const getServiceBillingInstructions = (
    serviceType: ServiceType
  ) =>
    booking.serviceBillingInstructions?.[serviceType] ?? "";

  const setServiceBillingInstructions = (
    serviceType: ServiceType,
    instructions: string
  ) => {
    setBooking((prev) => ({
      ...prev,
      serviceBillingInstructions: {
        ...prev.serviceBillingInstructions,
        [serviceType]: instructions,
      },
    }));
  };

  return (
    <BookingContext.Provider
      value={{
        booking,
        setBooking,
        getServiceRemarks,
        setServiceRemarks,
        getServiceBillingInstructions,
        setServiceBillingInstructions,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

/* =========================================================
   HOOK
   ========================================================= */

export function useBooking() {
  const context = useContext(BookingContext);

  if (!context) {
    throw new Error(
      "useBooking must be used inside BookingProvider"
    );
  }

  return context;
}