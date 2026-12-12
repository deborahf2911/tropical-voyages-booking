import {
  useCallback,
  useEffect,
  useState,
  useRef,
} from "react";
import {
  useParams,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  FileText,
} from "lucide-react";
import { useBooking } from "../../context/BookingContext";
import {
  getBookingById,
  getBookingByReference,
} from "../../services/bookingService";
import {
  cancelHotelReservation,
  getHotelReservations,
  getHotelReservationsByBookingId,
  getNextHotelReservationAmendment,
} from "../../services/hotelReservationService";

import VoucherList from "../../components/vouchers/VoucherList/VoucherList";
import VoucherModal from "../../components/vouchers/VoucherModal/VoucherModal";
import HotelVoucherEditor from "../../components/vouchers/HotelVoucherEditor/HotelVoucherEditor";

import "./Vouchers.scss";


type PageMode =
  | "list"
  | "create"
  | "amend";


export default function Vouchers() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const handledAmendId = useRef<number | null>(null);

  const {
    bookingId: bookingIdParam,
  } = useParams();

  const amendReservationId = (
    location.state as { amendReservationId?: number } | null
  )?.amendReservationId;


  const {
    booking,
    setBooking,
  } = useBooking();


  const bookingId =
    bookingIdParam
      ? Number(bookingIdParam)
      : null;


  const [
    reservations,
    setReservations,
  ] = useState<any[]>([]);


  const [
    loading,
    setLoading,
  ] = useState(false);


  const [
    selectedReservation,
    setSelectedReservation,
  ] = useState<any | null>(null);


  const [
    pageMode,
    setPageMode,
  ] = useState<PageMode>(
    amendReservationId ? "amend" : "create"
  );

  const [amendmentDetails, setAmendmentDetails] = useState<{
    amendmentCount: number;
    amendmentReference: string;
  } | null>(null);


  /* =========================================================
     LOAD ALL VOUCHERS

     Used when the user clicks Vouchers
     directly from the sidebar.
     ========================================================= */

  const loadReservations =
    useCallback(async () => {

      try {

        setLoading(true);


        const data =
          await getHotelReservations();


        setReservations(
          data ?? []
        );

      } catch (error) {

        console.error(
          "Failed to load vouchers:",
          error
        );


        setReservations([]);

      } finally {

        setLoading(false);
      }

    }, []);


  /* =========================================================
     LOAD VOUCHERS FOR SELECTED BOOKING

     Used when arriving from Dashboard:
     /vouchers/:bookingId
     ========================================================= */

  const loadBookingReservations =
    useCallback(async () => {

      if (
        !bookingId ||
        Number.isNaN(bookingId)
      ) {

        setReservations([]);

        return;
      }


      try {

        setLoading(true);


        const data =
          await getHotelReservationsByBookingId(
            bookingId
          );


        setReservations(
          data ?? []
        );

      } catch (error) {

        console.error(
          "Failed to load booking vouchers:",
          error
        );


        setReservations([]);

      } finally {

        setLoading(false);
      }

    }, [bookingId]);

    const loadBookingReservationsForId = useCallback(
      async (id: number) => {
        try {
          setLoading(true);

          const data = await getHotelReservationsByBookingId(id);
          setReservations(data ?? []);
        } catch (error) {
          console.error("Failed to load booking vouchers:", error);
          setReservations([]);
        } finally {
          setLoading(false);
        }
      },
      []
    );


  /* =========================================================
     LOAD BOOKING INTO BOOKING CONTEXT
     ========================================================= */

  const loadBookingIntoContext =
    useCallback(
      async (
        id: number,
        resetHotelFields = true
      ) => {

        const data =
          await getBookingById(id);


        setBooking((current: any) => ({

          ...current,


          /* =========================
             BOOKING DETAILS
             ========================= */

          bookingId:
            data.booking_id,

          bookingReference:
            data.booking_reference || "",

          guestName:
            data.guest_name || "",

          nationality:
            data.nationality || "",

          adults:
            data.adults ?? 0,

          children:
            data.children ?? 0,

          arrivalDate:
            data.arrival_date || "",

          departureDate:
            data.departure_date || "",

          remarks:
            data.remarks || "",

          travelAgentId:
            data.travel_agent_id ?? null,


          /* =========================
             HOTEL VOUCHER DETAILS
             ========================= */

          ...(resetHotelFields
            ? {

                hotelId:
                  null,

                hotelName:
                  "",

                hotelBranchId:
                  null,

                hotelBranch:
                  "",

                hotelAddress:
                  "",

                checkIn:
                  "",

                checkOut:
                  "",

                noOfNights:
                  0,

                roomType:
                  "",

                noOfRooms:
                  0,

                mealPlan:
                  "",

                rating:
                  0,

                billingInstructions:
                  "",

                hotelSpecialRequests: 
                  "",

              }
            : {}),

        }));


        return data;

      },
      [setBooking]
    );


  
  /* =========================================================
     INITIALISE VOUCHER PAGE
     ========================================================= */

  useEffect(() => {
    let cancelled = false;

    const initialisePage = async () => {
      // Dashboard: load the selected booking and its vouchers.
      if (bookingId && !Number.isNaN(bookingId)) {
        try {
          setLoading(true);

          await loadBookingIntoContext(bookingId, true);
          await loadBookingReservations();

          if (cancelled) return;

          if (!amendReservationId) {
            setSelectedReservation(null);
            setPageMode("create");
          }
        } catch (error) {
          console.error(
            "Failed to initialise booking voucher page:",
            error
          );

          if (!cancelled) {
            alert("Failed to load the selected booking.");
          }
        } finally {
          if (!cancelled) {
            setLoading(false);
          }
        }

        return;
      }

      // Sidebar: show the form and load only the current
      // booking's vouchers, if a booking is available.
      setSelectedReservation(null);
      setPageMode("create");

      try {
        let currentBookingId = booking.bookingId;

        if (
          !currentBookingId &&
          booking.bookingReference.trim()
        ) {
          const existingBooking = await getBookingByReference(
            booking.bookingReference.trim()
          );

          if (existingBooking) {
            currentBookingId = existingBooking.booking_id;
          }
        }

        if (cancelled) return;

        if (currentBookingId) {
          await loadBookingIntoContext(currentBookingId, true);
          await loadBookingReservationsForId(currentBookingId);
        } else {
          // No booking selected: show a blank form and no
          // unrelated vouchers.
          setReservations([]);
        }
      } catch (error) {
        console.error(
          "Failed to load vouchers for the current booking:",
          error
        );

        if (!cancelled) {
          setReservations([]);
        }
      }
    };

    void initialisePage();

    return () => {
      cancelled = true;
    };
  }, [
    bookingId,
    booking.bookingId,
    booking.bookingReference,
    loadBookingIntoContext,
    loadBookingReservations,
    loadBookingReservationsForId,
  ]);


  /* =========================================================
     OPEN EXISTING VOUCHER
     ========================================================= */

  const handleOpenVoucher =
    (
      reservation: any
    ) => {

      setSelectedReservation(
        reservation
      );
    };


  /* =========================================================
     AMEND EXISTING VOUCHER
     ========================================================= */

  const handleAmendVoucher = useCallback(async (reservation: any) => {

      console.log(
        "AMENDING RESERVATION:",
        reservation
      );

      console.log(
        "RESERVATION ID:",
        reservation.reservation_id
      );

      try {

        // Calculate the next amendment reference.
        const nextAmendment =
          await getNextHotelReservationAmendment(
            reservation.reservation_id
          );

        setAmendmentDetails(nextAmendment);

        const reservationBookingId =
          Number(
            reservation.booking_id
          );


        /*
         * Load original booking information first.
         */

        await loadBookingIntoContext(
          reservationBookingId,
          true
        );


        const hotel =
          reservation.hotels;


        const branch =
          reservation.hotel_branches;


        /*
         * Populate the editor with the EXISTING
         * reservation values.
         */

        setBooking((current: any) => ({

          ...current,


          hotelId:
            reservation.hotel_id,

          hotelName:
            hotel?.hotel_name || "",

          hotelBranchId:
            reservation.hotel_branch_id,

          hotelBranch:
            branch?.branch_name || "",

          hotelAddress:
            branch?.hotel_address || "",


          checkIn:
            reservation.check_in || "",

          checkOut:
            reservation.check_out || "",

          noOfNights:
            reservation.no_of_nights ?? 0,


          roomType:
            reservation.room_type || "",

          noOfRooms:
            reservation.no_of_rooms ?? 0,

          mealPlan:
            reservation.meal_plan || "",

          rating:
            reservation.rating ?? 0,


          /*
           * Restore voucher-specific text fields.
           */

          billingInstructions:
            reservation.billing_instructions || "",

          hotelSpecialRequests:
            reservation.special_requests || "",

        }));


        /*
         * Keep the selected reservation.
         *
         * Its reservation_id is passed into
         * HotelVoucherEditor so Confirm knows
         * that this is an UPDATE, not an INSERT.
         */

        setSelectedReservation(
          reservation
        );


        setPageMode(
          "amend"
        );

      } catch (error) {

        console.error(
          "Failed to prepare voucher amendment:",
          error
        );


        alert(
          "Failed to open this voucher for amendment."
        );
      }
    }, [loadBookingIntoContext, setBooking]);

    useEffect(() => {
      if (!bookingId || !amendReservationId || loading) return;
      
      if (handledAmendId.current === amendReservationId) return;
      
      const reservation = reservations.find(
        (item) =>
          Number(item.reservation_id) === Number(amendReservationId)
      );
      
      if (!reservation) return;
      
      handledAmendId.current = Number(amendReservationId);
      
      navigate(location.pathname, {
        replace: true,
        state: null,
      });
      
      void handleAmendVoucher(reservation);
    }, [
      bookingId,
      amendReservationId,
      loading,
      reservations,
      navigate,
      location.pathname,
      handleAmendVoucher,
    ]);


  /* =========================================================
     CANCEL VOUCHER
     ========================================================= */

  const handleCancelVoucher =
    async (
      reservation: any
    ) => {

      if (
        reservation.status ===
        "cancelled"
      ) {

        return;
      }


      const confirmed =
        window.confirm(
          "Are you sure you want to cancel this voucher?"
        );


      if (!confirmed) {

        return;
      }


      try {

        await cancelHotelReservation(
          reservation.reservation_id
        );


        setSelectedReservation(
          null
        );


        if (bookingId) {

          await loadBookingReservations();

        } else {

          await loadReservations();
        }

      } catch (error) {

        console.error(
          "Failed to cancel voucher:",
          error
        );


        alert(
          "Failed to cancel the voucher."
        );
      }
    };


  /* =========================================================
     AFTER NEW VOUCHER SAVED
     ========================================================= */

  const handleCreateSaved =
    async () => {

      /*
       * Refresh the Existing Vouchers list
       * underneath the editor.
       */

      if (bookingId) {

        await loadBookingReservations();

      } else {

        await loadReservations();
      }
    };


  /* =========================================================
     AFTER AMENDMENT SAVED
     ========================================================= */

  const handleAmendSaved =
    async () => {

      /*
       * The existing reservation has now been UPDATED.
       *
       * Do not create another voucher.
       */

      setSelectedReservation(
        null
      );


      setAmendmentDetails(null);


      if (bookingId) {

        /*
         * Return to a clean create form for
         * this booking.
         */

        await loadBookingIntoContext(
          bookingId,
          true
        );


        await loadBookingReservations();


        setPageMode(
          "create"
        );

      } else {

        /*
         * User amended from the global
         * All Vouchers page.
         */

        await loadReservations();


        setPageMode(
          "list"
        );
      }
    };


  /* =========================================================
     BACK FROM AMEND
     ========================================================= */

  const handleBack =
    async () => {

      setSelectedReservation(
        null
      );

      setAmendmentDetails(null);


      if (bookingId) {

        try {

          await loadBookingIntoContext(
            bookingId,
            true
          );


          await loadBookingReservations();


          setPageMode(
            "create"
          );

        } catch (error) {

          console.error(
            "Failed to return to booking voucher form:",
            error
          );
        }


        return;
      }


      setPageMode(
        "list"
      );


      await loadReservations();
    };


  /* =========================================================
     BOOKING SELECTED

     FORM + PREVIEW + EXISTING VOUCHERS
     ========================================================= */

  if (pageMode === "create") {

    return (
      <div className="voucher-management-page">

        {/* =========================================
            PAGE HEADING
        ========================================= */}

        <div className="voucher-management-header">

          <div>

            <span className="page-eyebrow">
              VOUCHERS
            </span>


            <h1>
              Create Hotel Voucher
            </h1>


            <p>
              Complete the hotel details for
              the selected booking.
            </p>

          </div>

        </div>


        {/* =========================================
            FORM + PREVIEW
        ========================================= */}

        <HotelVoucherEditor
          onSaved={
            handleCreateSaved
          }
        />


        {/* =========================================
            EXISTING VOUCHER POPUP
        ========================================= */}

        {selectedReservation && (

          <VoucherModal
            reservation={
              selectedReservation
            }

            onClose={() =>
              setSelectedReservation(
                null
              )
            }

            onAmend={
              handleAmendVoucher
            }

            onCancel={
              handleCancelVoucher
            }
          />

        )}

      </div>
    );
  }


  /* =========================================================
     AMEND EXISTING VOUCHER
     ========================================================= */

  if (
    pageMode === "amend"
  ) {

    if (!selectedReservation) {
      return (
        <div className="voucher-management-page">
          <p>Loading amendment details...</p>
        </div>
      );
    }

    return (
      <div className="voucher-management-page">

        <div className="voucher-management-header">

          <div>

            <span className="page-eyebrow">
              VOUCHERS
            </span>


            <h1>
              Amend Hotel Voucher
            </h1>


            <p>
              Update the hotel voucher details.
            </p>

          </div>


          <button
            type="button"
            className="voucher-back-btn"
            onClick={
              handleBack
            }
          >
            ← Back
          </button>

        </div>


        <HotelVoucherEditor
          reservation_id={
            selectedReservation?.reservation_id ??
            null
          }

          initialHotelBookingReference={
            selectedReservation?.hotel_booking_reference ??
            ""
          }

          amendmentDetails={
            amendmentDetails
          }

          onSaved={
            handleAmendSaved
          }
        />

      </div>
    );
  }


  /* =========================================================
     SIDEBAR /vouchers

     ALL SAVED VOUCHERS
     ========================================================= */

  return (
    <div className="voucher-management-page">

      <div className="voucher-management-header">

        <div>

          <span className="page-eyebrow">
            VOUCHERS
          </span>


          <h1>
            All Vouchers
          </h1>


          <p>
            View and manage all hotel vouchers.
          </p>

        </div>

      </div>


      <div className="voucher-list-card">

        <div className="voucher-list-card-header">

          <div className="voucher-list-heading">

            <div className="voucher-list-heading-icon">

              <FileText
                size={20}
              />

            </div>


            <div>

              <h2>
                Hotel Vouchers
              </h2>


              <span>

                {loading
                  ? "Loading..."
                  : `${reservations.length} voucher${
                      reservations.length === 1
                        ? ""
                        : "s"
                    }`}

              </span>

            </div>

          </div>

        </div>


        <VoucherList
          reservations={
            reservations
          }

          loading={
            loading
          }

          onOpenVoucher={
            handleOpenVoucher
          }
        />

      </div>


      {selectedReservation && (

        <VoucherModal
          reservation={
            selectedReservation
          }

          onClose={() =>
            setSelectedReservation(
              null
            )
          }

          onAmend={
            handleAmendVoucher
          }

          onCancel={
            handleCancelVoucher
          }
        />

      )}

    </div>
  );
}