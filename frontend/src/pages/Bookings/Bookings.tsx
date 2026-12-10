import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import BookingForm from "../../components/bookings/BookingForm/BookingForm";
import VoucherPreview from "../../components/bookings/VoucherPreview/VoucherPreview";

import {
  createEmptyBooking,
  useBooking,
} from "../../context/BookingContext";

import "./Bookings.scss";


type ServiceType =
  | "national-park-safaris"
  | "boat-rides"
  | "whale-watching"
  | "water-sports";


interface BookingsProps {
  serviceType?: ServiceType;
}


interface BookingLocationState {
  newBooking?: boolean;
}


export default function Bookings({
  serviceType,
}: BookingsProps) {

  const {
    booking,
    setBooking,
  } = useBooking();

  const location = useLocation();

  const locationState =
    location.state as BookingLocationState | null;


  /* =========================================================
     SERVICE CONFIGURATION
     ========================================================= */

  const serviceConfig = {
    "national-park-safaris": {
      pageTitle: "National Park Safaris",
      voucherTitle: "SAFARI VOUCHER",
    },

    "boat-rides": {
      pageTitle: "Boat Rides",
      voucherTitle: "BOAT RIDES VOUCHER",
    },

    "whale-watching": {
      pageTitle: "Whale Watching",
      voucherTitle: "WHALE WATCHING VOUCHER",
    },

    "water-sports": {
      pageTitle: "Water Sports",
      voucherTitle: "WATER SPORTS VOUCHER",
    },
  } as const;


  const activeService =
    serviceType
      ? serviceConfig[serviceType]
      : null;


  
  /* =========================================================
     INITIALISE NEW BOOKING
     ========================================================= */

  useEffect(() => {
    if (!locationState?.newBooking) {
      return;
    }

    // Always start a fresh Hotel booking when explicitly
    // navigating to Bookings or clicking Create New Booking.
    setBooking({
      ...createEmptyBooking(),
      serviceType: undefined,
    });
  }, [
    location.key,
    locationState?.newBooking,
    setBooking,
  ]);


  /* =========================================================
     KEEP SERVICE TYPE IN SYNC
     ========================================================= */

  useEffect(() => {

    if (locationState?.newBooking) {
      return;
    }

    const nextServiceType =
      serviceType ?? undefined;

    setBooking((currentBooking) => {

      if (
        currentBooking.serviceType ===
        nextServiceType
      ) {
        return currentBooking;
      }

      return {
        ...currentBooking,

        serviceType:
          nextServiceType,
      };

    });

  }, [
    serviceType,
    locationState?.newBooking,
    setBooking,
  ]);


  /* =========================================================
     PAGE
     ========================================================= */

  return (
    <div className="bookings-page">


      {/* =====================================================
          LEFT SIDE - BOOKING FORM
          ===================================================== */}

      <div className="booking-form-section">

        {activeService && (

          <div className="service-page-heading">

            <span>
              SERVICES
            </span>

            <h1>
              {activeService.pageTitle}
            </h1>

          </div>

        )}


        <BookingForm
          booking={booking}
          setBooking={setBooking}
        />

      </div>


      {/* =====================================================
          RIGHT SIDE - PREVIEW
          ===================================================== */}

      <VoucherPreview
        booking={booking}
      />


    </div>
  );
}