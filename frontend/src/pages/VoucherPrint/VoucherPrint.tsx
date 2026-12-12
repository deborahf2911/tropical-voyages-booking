import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";

import PrintableVoucher from "../../components/vouchers/PrintableVoucher/PrintableVoucher";

import { supabase } from "../../lib/supabase";

import type { Booking } from "../../types/Booking";

import "./VoucherPrint.scss";

export default function VoucherPrint() {
  const navigate = useNavigate();

  const location = useLocation();

  const { reservationId } = useParams();

  const [booking, setBooking] =
    useState<Booking | null>(null);

  const [voucherDetails, setVoucherDetails] = useState({
    hotelBookingReference: "",
    amendmentReference: "",
    amendmentReason: "",
  });

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    async function loadVoucher() {
      try {
        setLoading(true);
        setError("");

        if (!reservationId) {
          const previewState = location.state as {
            booking?: Booking;
            voucherDetails?: {
              hotelBookingReference?: string;
              amendmentReference?: string;
              amendmentReason?: string;
            };
          } | null;

          if (!previewState?.booking) {
            throw new Error("Preview data is missing.");
          }

          setBooking(previewState.booking);

          setVoucherDetails({
            hotelBookingReference:
              previewState.voucherDetails?.hotelBookingReference || "",
            amendmentReference:
              previewState.voucherDetails?.amendmentReference || "",
            amendmentReason:
              previewState.voucherDetails?.amendmentReason || "",
          });

          requestAnimationFrame(() => {
            document.documentElement.setAttribute(
              "data-voucher-ready",
              "true"
            );
          });

          return;
        }

        const numericReservationId =
          Number(reservationId);

        if (
          !Number.isInteger(
            numericReservationId
          )
        ) {
          throw new Error(
            "Invalid reservation ID."
          );
        }

        const { data, error } =
          await supabase
            .from("hotel_reservations")
            .select(`
              reservation_id,
              hotel_booking_reference,
              amendment_reference,
              amendment_reason,
              check_in,
              check_out,
              no_of_nights,
              room_type,
              no_of_rooms,
              meal_plan,
              billing_instructions,
              special_requests,

              bookings (
                booking_id,
                booking_reference,
                guest_name,
                nationality,
                adults,
                children,
                arrival_date,
                departure_date,
                remarks
              ),

              hotels (
                hotel_id,
                hotel_name
              ),

              hotel_branches (
                branch_id,
                branch_name,
                hotel_address
              )
            `)
            .eq(
              "reservation_id",
              numericReservationId
            )
            .single();

        if (error) {
          throw error;
        }

        if (!data) {
          throw new Error(
            "Voucher could not be found."
          );
        }

        /*
         * Supabase nested relation objects.
         *
         * We keep this conversion here so
         * PrintableVoucher does not need to
         * know anything about database rows.
         */
        const bookingData: any =
          data.bookings;

        const hotelData: any =
          data.hotels;

        const branchData: any =
          data.hotel_branches;

        if (!bookingData) {
          throw new Error(
            "The booking linked to this voucher could not be found."
          );
        }

        const adults =
          Number(
            bookingData.adults ?? 0
          );

        const children =
          Number(
            bookingData.children ?? 0
          );

        const printableBooking =
          {
            bookingId:
              bookingData.booking_id,

            bookingReference:
              bookingData.booking_reference ??
              "",

            guestName:
              bookingData.guest_name ??
              "",

            nationality:
              bookingData.nationality ??
              "",

            adults,

            children,

            pax: adults + children,

            arrivalDate:
              bookingData.arrival_date ??
              "",

            departureDate:
              bookingData.departure_date ??
              "",

            hotelId:
              hotelData?.hotel_id,

            hotelName:
              hotelData?.hotel_name ??
              "",

            hotelBranchId:
              branchData?.branch_id,

            hotelBranch:
              branchData?.branch_name ??
              "",

            hotelAddress:
              branchData?.hotel_address ??
              "",

            checkIn:
              data.check_in ?? "",

            checkOut:
              data.check_out ?? "",

            noOfNights:
              Number(
                data.no_of_nights ?? 0
              ),

            roomType:
              data.room_type ?? "",

            noOfRooms:
              Number(
                data.no_of_rooms ?? 0
              ),

            mealPlan:
              data.meal_plan ?? "",

            remarks:
              bookingData.remarks ?? "",

            billingInstructions:
              data.billing_instructions ?? "",

            hotelSpecialRequests:
              data.special_requests ?? "",

            /*
             * This is a hotel reservation,
             * therefore serviceType is left
             * undefined so PrintableVoucher
             * uses RESERVATION VOUCHER.
             */
            serviceType: undefined,
          } as Booking;

        setBooking(printableBooking);

        setVoucherDetails({
          hotelBookingReference: data.hotel_booking_reference || "",
          amendmentReference: data.amendment_reference || "",
          amendmentReason: data.amendment_reason || "",
        });

        /*
         * Tell Electron that the voucher data
         * itself has finished rendering.
         *
         * Electron will additionally wait for
         * document fonts/images before printing.
         */
        requestAnimationFrame(() => {
          document.documentElement.setAttribute(
            "data-voucher-ready",
            "true"
          );
        });
      } catch (err) {
        console.error(
          "Failed to load printable voucher:",
          err
        );

        setError(
          err instanceof Error
            ? err.message
            : "Failed to load voucher."
        );

        document.documentElement.setAttribute(
          "data-voucher-error",
          "true"
        );
      } finally {
        setLoading(false);
      }
    }

    loadVoucher();
  }, [reservationId, location.state]);

  if (loading) {
    return (
      <div className="voucher-print-status">
        Preparing voucher...
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="voucher-print-status">
        {error || "Voucher not found."}
      </div>
    );
  }

  return (
    <main className="voucher-print-page">

      <div className="voucher-preview-toolbar">
        <h2>Voucher Print Preview</h2>

        <div className="voucher-preview-actions">
          <button
            type="button"
            className="voucher-preview-close"
            onClick={() => {
              const state = location.state as {
                returnTo?: string;
                returnState?: unknown;
              } | null;

              if (state?.returnTo) {
                navigate(state.returnTo, {
                  state: state.returnState,
                });
              } else {
                navigate(-1);
              }
            }}
          >
            Close Preview
          </button>

          <button
            type="button"
            className="voucher-preview-print"
            onClick={() => {
              if (reservationId) {
                window.electronAPI?.logVoucherEvent(
                  "Print Dialog Requested",
                  Number(reservationId)
                );
              }

              window.print();
            }}
          >
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      <PrintableVoucher
        booking={booking}
        hotelBookingReference={voucherDetails.hotelBookingReference}
        amendmentReference={voucherDetails.amendmentReference}
        amendmentReason={voucherDetails.amendmentReason}
      />

    </main>
  );
}