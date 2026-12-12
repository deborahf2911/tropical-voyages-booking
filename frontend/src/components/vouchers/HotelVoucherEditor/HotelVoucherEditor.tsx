import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { createPortal } from "react-dom";

import { useBooking } from "../../../context/BookingContext";

import voucherTopBg from "../../../assets/images/voucher-top-bg.png";
import voucherBottom from "../../../assets/images/voucher-bottom-image.png";

import {
  getHotels,
  getHotelBranches,
} from "../../../services/hotelService";

import {
  createHotelReservation,
  updateHotelReservation,
} from "../../../services/hotelReservationService";

import PrintableVoucher from "../PrintableVoucher/PrintableVoucher";

import {
  Eye,
  UserRound,
  Globe,
  CalendarDays,
  Users,
  Building2,
  BedDouble,
  UtensilsCrossed,
  CalendarCheck2,
  CalendarX2,
  MoonStar,
  MapPinned,
  MessageSquareText,
} from "lucide-react";

import "../../../pages/Vouchers/Vouchers.scss";


interface HotelOption {
  hotelId: number;
  hotelName: string;

  branchId: number;
  branchName: string;

  hotelAddress: string;

  displayName: string;
}


interface HotelVoucherEditorProps {
  reservation_id?: number | null;
  initialHotelBookingReference?: string;
  amendmentDetails?: {
    amendmentCount: number;
    amendmentReference: string;
  } | null;
  onSaved?: () => void | Promise<void>;
}


export default function HotelVoucherEditor({
  reservation_id = null,
  initialHotelBookingReference = "",
  amendmentDetails = null,
  onSaved,
}: HotelVoucherEditorProps) {
  const {
    booking,
    setBooking,
  } = useBooking();

  const navigate = useNavigate();
  const location = useLocation();

  const [successMessage, setSuccessMessage] = useState("");

  const [amendmentReason, setAmendmentReason] = useState("");

  const [
    hotelOptions,
    setHotelOptions,
  ] = useState<HotelOption[]>([]);


  const [hotelSearch, setHotelSearch] = useState("");
  const [showHotelOptions, setShowHotelOptions] = useState(false);


  const [
    hotelBookingReference,
    setHotelBookingReference,
  ] = useState(
    initialHotelBookingReference
  );

  useEffect(() => {

    setHotelBookingReference(
      initialHotelBookingReference
    );

  }, [
    initialHotelBookingReference,
  ]);


  /* =========================================================
     FORMAT DATE
     ========================================================= */

  const formatDate = (
    date: string
  ) => {
    if (!date) {
      return "-";
    }

    return new Date(date)
      .toLocaleDateString(
        "en-GB",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }
      );
  };


  /* =========================================================
     VOUCHER READY
     ========================================================= */

  const isVoucherReady =
    !!booking.hotelName;

    /* =========================================================
     OPEN FULL PRINTABLE PREVIEW
     ========================================================= */

  const handleViewPrintableVoucher = () => {
    navigate("/voucher-preview", {
      state: {
        booking: {
          ...booking,
          pax:
            Number(booking.adults || 0) +
            Number(booking.children || 0),
        },
        voucherDetails: {
          hotelBookingReference,
          amendmentReference:
            amendmentDetails?.amendmentReference || "",
          amendmentReason,
        },
        returnTo: location.pathname,
        returnState: reservation_id
          ? { amendReservationId: reservation_id }
          : null,
      },
    });
  };


  /* =========================================================
     LOAD HOTELS + BRANCHES INTO ONE DROPDOWN
     ========================================================= */

  useEffect(() => {
    async function loadHotelOptions() {
      try {
        const hotelData =
          await getHotels();

        const combinedOptions:
          HotelOption[] = [];


        for (
          const hotel of hotelData
        ) {
          const branches =
            await getHotelBranches(
              hotel.hotel_id
            );


          if (
            branches &&
            branches.length > 0
          ) {
            branches.forEach(
              (branch: any) => {
                combinedOptions.push({
                  hotelId:
                    hotel.hotel_id,

                  hotelName:
                    hotel.hotel_name,

                  branchId:
                    branch.branch_id,

                  branchName:
                    branch.branch_name,

                  hotelAddress:
                    branch.hotel_address ||
                    "",

                  displayName:
                    `${hotel.hotel_name} - ${branch.branch_name}`,
                });
              }
            );
          }
        }


        setHotelOptions(
          combinedOptions
        );

      } catch (error) {
        console.error(
          "Failed to load hotels:",
          error
        );
      }
    }


    loadHotelOptions();

  }, []);


  useEffect(() => {
    const selectedHotel = hotelOptions.find(
      (option) =>
        option.hotelId === booking.hotelId &&
        option.branchId === booking.hotelBranchId
    );

    setHotelSearch(selectedHotel?.displayName ?? "");
  }, [hotelOptions, booking.hotelId, booking.hotelBranchId]);


  /* =========================================================
     CONFIRM HOTEL RESERVATION
     ========================================================= */

  const handleConfirm =
    async () => {

      const bookingId =
        booking.bookingId;

      const hotelId =
        booking.hotelId;

      const hotelBranchId =
        booking.hotelBranchId;


      /* =====================================================
        VALIDATION
        ===================================================== */

      if (!bookingId) {

        alert(
          "Booking ID is missing."
        );

        return;
      }


      if (!hotelId) {

        alert(
          "Please select a hotel."
        );

        return;
      }


      if (!hotelBranchId) {

        alert(
          "Please select a hotel."
        );

        return;
      }


      if (
        !booking.checkIn ||
        !booking.checkOut
      ) {

        alert(
          "Please select the check-in and check-out dates."
        );

        return;
      }


      if (
        booking.noOfRooms <= 0
      ) {

        alert(
          "Please enter the number of rooms."
        );

        return;
      }


      if (
        booking.noOfNights < 0
      ) {

        alert(
          "Number of nights cannot be negative."
        );

        return;
      }

      if (reservation_id && !amendmentReason.trim()) {
        alert("Please enter the reason for the amendment.");
        return;
      }


      /* =====================================================
        DATE VALIDATION

        We validate the dates, but we DO NOT automatically
        calculate or overwrite No. of Nights.
        ===================================================== */

      const checkIn =
        new Date(
          `${booking.checkIn}T00:00:00`
        );

      const checkOut =
        new Date(
          `${booking.checkOut}T00:00:00`
        );


      if (
        checkOut <= checkIn
      ) {

        alert(
          "Check-out date must be after the check-in date."
        );

        return;
      }


      /* =====================================================
        RESERVATION DATA
        ===================================================== */

      const reservationData = {

        booking_id:
          bookingId,

        hotel_id:
          hotelId,

        hotel_branch_id:
          hotelBranchId,

        hotel_booking_reference:
          hotelBookingReference ||
          undefined,

        check_in:
          booking.checkIn,

        check_out:
          booking.checkOut,

        /*
        * Keep the number entered by the user.
        */

        no_of_nights:
          booking.noOfNights,

        room_type:
          booking.roomType ||
          undefined,

        no_of_rooms:
          booking.noOfRooms,

        meal_plan:
          booking.mealPlan ||
          undefined,

        rating:
          booking.rating ||
          undefined,

        billing_instructions:
          booking.billingInstructions ||
          undefined,

        special_requests:
          booking.hotelSpecialRequests?.trim() ||
          undefined,

        ...(reservation_id && amendmentDetails
          ? {
              amendment_count: amendmentDetails.amendmentCount,
              amendment_reference: amendmentDetails.amendmentReference,
              amendment_reason: amendmentReason.trim(),
              amended_at: new Date().toISOString(),
            }
          : {}),
      };


      try {

        /* ===================================================
          AMEND EXISTING VOUCHER
          =================================================== */

        if (reservation_id) {

          await updateHotelReservation(
            reservation_id,
            reservationData
          );

          setSuccessMessage(
            "Hotel voucher amended successfully!"
          );

        } else {

          await createHotelReservation(
            reservationData
          );

          setSuccessMessage(
            "Hotel voucher saved successfully!"
          );
        }


        /* ===================================================
          NOTIFY PARENT PAGE

          This refreshes the voucher list.
          =================================================== */

        if (onSaved) {

          await onSaved();
        }

      } catch (error) {

        console.error(
          reservation_id
            ? "Failed to amend hotel voucher:"
            : "Failed to save hotel voucher:",
          error
        );


        alert(
          reservation_id
            ? "Failed to amend hotel voucher."
            : "Failed to save hotel voucher."
        );
      }
    };


  /* =========================================================
     PAGE
     ========================================================= */

  return (
    <>

      <div className="vouchers-page">


        {/* ===================================================
            FORM
        =================================================== */}

        <div className="voucher-form-card">


          <div className="booking-header">

            <div>

              <span>
                HOTEL & BOOKING DETAILS
              </span>

            </div>

          </div>


          <div className="form-grid">


            {/* ===============================================
                HOTEL
            =============================================== */}


            <div className="form-group full-width">
              <label>
                Select Hotel
                <span className="required">*</span>
              </label>

              <div className="searchable-select">
                <input
                  type="text"
                  value={hotelSearch}
                  onFocus={() => setShowHotelOptions(true)}
                  onChange={(e) => {
                    const value = e.target.value;

                    setHotelSearch(value);
                    setShowHotelOptions(true);

                    setBooking((prev) => ({
                      ...prev,
                      hotelId: null,
                      hotelName: "",
                      hotelBranchId: null,
                      hotelBranch: "",
                      hotelAddress: "",
                    }));
                  }}
                  onBlur={() => {
                    setTimeout(() => {
                      setShowHotelOptions(false);
                    }, 150);
                  }}
                  placeholder="Search or select a hotel..."
                  required
                />

                <button
                  type="button"
                  className="searchable-select-toggle"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() =>
                    setShowHotelOptions((prev) => !prev)
                  }
                >
                  ▾
                </button>

                {showHotelOptions && (
                  <div className="searchable-select-options">
                    {hotelOptions
                      .filter((option) =>
                        option.displayName
                          .toLowerCase()
                          .includes(hotelSearch.toLowerCase())
                      )
                      .map((option) => (
                        <button
                          type="button"
                          key={`${option.hotelId}-${option.branchId}`}
                          className="searchable-select-option"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => {
                            setHotelSearch(option.displayName);

                            setBooking((prev) => ({
                              ...prev,
                              hotelId: option.hotelId,
                              hotelName: option.hotelName,
                              hotelBranchId: option.branchId,
                              hotelBranch: option.branchName,
                              hotelAddress: option.hotelAddress,
                            }));

                            setShowHotelOptions(false);
                          }}
                        >
                          {option.displayName}
                        </button>
                      ))}

                    {hotelOptions.filter((option) =>
                      option.displayName
                        .toLowerCase()
                        .includes(hotelSearch.toLowerCase())
                    ).length === 0 && (
                      <div className="searchable-select-empty">
                        No hotels found
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>


            {/* ===============================================
                BOOKING REFERENCES
            =============================================== */}

            <div className="form-group">

              <label>
                Booking Reference
              </label>

              <input
                value={
                  amendmentDetails?.amendmentReference ||
                  booking.bookingReference
                }
                readOnly
              />

            </div>

            {reservation_id && amendmentDetails && (
              <div className="form-group full-width">
                <label>
                  Reason for Amendment
                  <span className="required">*</span>
                </label>

                <textarea
                  rows={3}
                  value={amendmentReason}
                  onChange={(e) =>
                    setAmendmentReason(e.target.value)
                  }
                  placeholder="Enter the reason for amending this voucher"
                />
              </div>
            )}


            <div className="form-group">

              <label>
                Your Booking Reference
                {" "}
                (if any)
              </label>

              <input
                type="text"

                value={
                  hotelBookingReference
                }

                onChange={(e) =>
                  setHotelBookingReference(
                    e.target.value
                  )
                }
              />

            </div>


            {/* ===============================================
                DATES
            =============================================== */}

            <div className="form-group">

              <label>
                Check-in Date
                <span className="required">
                  *
                </span>
              </label>

              <input
                type="date"

                required

                value={
                  booking.checkIn
                }

                onChange={(e) =>
                  setBooking({
                    ...booking,

                    checkIn:
                      e.target.value,
                  })
                }
              />

            </div>


            <div className="form-group">

              <label>
                Check-out Date
                <span className="required">
                  *
                </span>
              </label>

              <input
                type="date"

                required

                value={
                  booking.checkOut
                }

                onChange={(e) =>
                  setBooking({
                    ...booking,

                    checkOut:
                      e.target.value,
                  })
                }
              />

            </div>


            <div className="form-group">

              <label>
                No. of Nights
              </label>

              <input
                type="number"

                min={0}

                value={
                  booking.noOfNights
                }

                onChange={(e) =>
                  setBooking({
                    ...booking,

                    noOfNights:
                      Number(
                        e.target.value
                      ),
                  })
                }
              />

            </div>


            {/* ===============================================
                ROOM DETAILS
            =============================================== */}

            <div className="form-group">

              <label>
                Room Type
              </label>

              <select
                value={
                  booking.roomType
                }

                onChange={(e) =>
                  setBooking({
                    ...booking,

                    roomType:
                      e.target.value,
                  })
                }
              >

                <option value="">
                  Select Room Type
                </option>

                <option>
                  Single
                </option>

                <option>
                  Double
                </option>

                <option>
                  Triple
                </option>

                <option>
                  Family
                </option>

              </select>

            </div>


            <div className="form-group">

              <label>
                No. of Rooms
                <span className="required">
                  *
                </span>
              </label>

              <input
                type="number"

                required

                min={0}

                value={
                  booking.noOfRooms
                }

                onChange={(e) =>
                  setBooking({
                    ...booking,

                    noOfRooms:
                      Number(
                        e.target.value
                      ),
                  })
                }
              />

            </div>


            <div className="form-group">

              <label>
                Meal Plan
              </label>

              <select
                value={
                  booking.mealPlan
                }

                onChange={(e) =>
                  setBooking({
                    ...booking,

                    mealPlan:
                      e.target.value,
                  })
                }
              >

                <option value="">
                  Select Meal Plan
                </option>

                <option>
                  BB
                </option>

                <option>
                  HB
                </option>

                <option>
                  FB
                </option>

                <option>
                  AI
                </option>

              </select>

            </div>


            {/* ===============================================
                BILLING
            =============================================== */}

            <div className="form-group full-width">

              <label>
                Billing Instructions
              </label>

              <textarea
                rows={4}

                value={
                  booking.billingInstructions ||
                  ""
                }

                onChange={(e) =>
                  setBooking({
                    ...booking,

                    billingInstructions:
                      e.target.value,
                  })
                }
              />

            </div>


            {/* ===============================================
                REMARKS
            =============================================== */}

            <div className="form-group full-width">

              <label>
                Special Requests /
                Notes to Hotel
              </label>

              <textarea
                rows={4}
                value={booking.hotelSpecialRequests}
                onChange={(e) =>
                  setBooking((prev) => ({
                    ...prev,
                    hotelSpecialRequests: e.target.value,
                  }))
                }
              />

            </div>

          </div>


          {/* ===============================================
              ACTIONS
          =============================================== */}

          {successMessage && (
            <div className="voucher-success-message" role="status">
              {successMessage}
              <button
                type="button"
                onClick={() => setSuccessMessage("")}
                aria-label="Dismiss notification"
              >
                ×
              </button>
            </div>
          )}

          <div className="voucher-actions">

            <button
              className="hotel-btn"

              onClick={
                handleConfirm
              }
            >
              Confirm
            </button>

          </div>

        </div>


        {/* ===================================================
            PREVIEW
        =================================================== */}

        <div className="preview-card">


          <div className="preview-header">


            <div className="preview-title">

              <div className="preview-icon">

                <Eye size={18} />

              </div>


              <div className="preview-heading-text">

                <h2>
                  Voucher Preview
                </h2>

                <span>
                  Review the reservation
                  before printing
                </span>

              </div>

            </div>


            <button
              type="button"
              className="preview-print-btn"
              onClick={handleViewPrintableVoucher}
              disabled={
                reservation_id
                  ? false
                  : !(
                      booking.hotelId &&
                      booking.hotelBranchId &&
                      booking.checkIn &&
                      booking.checkOut &&
                      booking.noOfRooms > 0 &&
                      new Date(`${booking.checkOut}T00:00:00`) >
                        new Date(`${booking.checkIn}T00:00:00`)
                    )
              }
            >
              <Eye size={18} />
              <span>View Printable Voucher</span>
            </button>

          </div>


          {isVoucherReady ? (

            <div className="voucher-paper">


              {/* =============================================
                  HEADER
              ============================================= */}

              <div className="voucher-header">

                <img
                  src={
                    voucherTopBg
                  }

                  className="voucher-header-bg"

                  alt=""
                />


                <div className="voucher-ref">

                  {amendmentDetails?.amendmentReference || booking.bookingReference}

                </div>

              </div>


              {/* =============================================
                  CONTENT
              ============================================= */}

              <div className="voucher-content">


                {/* ===========================================
                    GUEST DETAILS
                =========================================== */}

                <div className="info-grid">


                  <div className="info-column">


                    <div className="info-row">

                      <UserRound
                        className="info-icon"
                        size={22}
                      />

                      <div>

                        <span>
                          Guest Name
                        </span>

                        <strong>
                          {
                            booking.guestName
                          }
                        </strong>

                      </div>

                    </div>


                    <div className="info-row">

                      <CalendarDays
                        className="info-icon"
                        size={22}
                      />

                      <div>

                        <span>
                          Arrival Date
                        </span>

                        <strong>
                          {
                            formatDate(
                              booking.arrivalDate
                            )
                          }
                        </strong>

                      </div>

                    </div>


                    <div className="info-row">

                      <Users
                        className="info-icon"
                        size={22}
                      />

                      <div>

                        <span>
                          No. of Pax
                        </span>

                        <strong>

                          {
                            booking.adults
                          }{" "}
                          Adult
                          {
                            booking.adults !== 1
                              ? "s"
                              : ""
                          }

                          {
                            booking.children > 0 &&
                            `, ${booking.children} Child${
                              booking.children !== 1
                                ? "ren"
                                : ""
                            }`
                          }

                        </strong>

                      </div>

                    </div>

                  </div>


                  <div className="info-divider" />


                  <div className="info-column">


                    <div className="info-row">

                      <Globe
                        className="info-icon"
                        size={22}
                      />

                      <div>

                        <span>
                          Nationality
                        </span>

                        <strong>
                          {
                            booking.nationality
                          }
                        </strong>

                      </div>

                    </div>


                    <div className="info-row">

                      <CalendarDays
                        className="info-icon"
                        size={22}
                      />

                      <div>

                        <span>
                          Departure Date
                        </span>

                        <strong>
                          {
                            formatDate(
                              booking.departureDate
                            )
                          }
                        </strong>

                      </div>

                    </div>

                  </div>

                </div>


                {/* ===========================================
                    HOTEL DETAILS
                =========================================== */}

                <div className="info-grid">


                  <div className="info-column">


                    <div className="info-row">

                      <Building2
                        className="info-icon"
                        size={22}
                      />

                      <div>

                        <span>
                          Hotel
                        </span>

                        <strong>

                          {
                            booking.hotelName ||
                            "-"
                          }

                          {
                            booking.hotelBranch
                              ? ` - ${booking.hotelBranch}`
                              : ""
                          }

                        </strong>

                      </div>

                    </div>


                    <div className="info-row">

                      <BedDouble
                        className="info-icon"
                        size={22}
                      />

                      <div>

                        <span>
                          Room Type
                        </span>

                        <strong>
                          {
                            booking.roomType ||
                            "-"
                          }
                        </strong>

                      </div>

                    </div>


                    <div className="info-row">

                      <UtensilsCrossed
                        className="info-icon"
                        size={22}
                      />

                      <div>

                        <span>
                          Meal Plan
                        </span>

                        <strong>
                          {
                            booking.mealPlan ||
                            "-"
                          }
                        </strong>

                      </div>

                    </div>


                    <div className="info-row">

                      <CalendarCheck2
                        className="info-icon"
                        size={22}
                      />

                      <div>

                        <span>
                          Check In
                        </span>

                        <strong>
                          {
                            formatDate(
                              booking.checkIn
                            )
                          }
                        </strong>

                      </div>

                    </div>

                  </div>


                  <div className="info-divider" />


                  <div className="info-column">


                    <div className="info-row">

                      <CalendarX2
                        className="info-icon"
                        size={22}
                      />

                      <div>

                        <span>
                          Check Out
                        </span>

                        <strong>
                          {
                            formatDate(
                              booking.checkOut
                            )
                          }
                        </strong>

                      </div>

                    </div>


                    <div className="info-row">

                      <MoonStar
                        className="info-icon"
                        size={22}
                      />

                      <div>

                        <span>
                          No. of Nights
                        </span>

                        <strong>
                          {
                            booking.noOfNights
                          }
                        </strong>

                      </div>

                    </div>


                    <div className="info-row">

                      <MapPinned
                        className="info-icon"
                        size={22}
                      />

                      <div>

                        <span>
                          Hotel Address
                        </span>

                        <strong>
                          {
                            booking.hotelAddress ||
                            "-"
                          }
                        </strong>

                      </div>

                    </div>

                  </div>

                </div>


                {/* ===========================================
                    REMARKS
                =========================================== */}

                <div className="info-row">

                  <MessageSquareText
                    className="info-icon"
                    size={22}
                  />

                  <div>

                    <span>
                      Remarks
                    </span>

                    <strong
                      style={{
                        whiteSpace:
                          "pre-wrap",
                      }}
                    >
                      {booking.hotelSpecialRequests || "-"}
                    </strong>

                  </div>

                </div>


                {amendmentReason.trim() && (
                  <div className="preview-detail">
                    <strong>Reason for Amendment:</strong>
                    <p>{amendmentReason}</p>
                  </div>
                )}


                <div className="voucher-bottom">

                  <img
                    src={
                      voucherBottom
                    }

                    alt=""
                  />

                </div>

              </div>

            </div>

          ) : (

            <div className="voucher-placeholder">

              <h3>
                Voucher Preview
              </h3>

              <p>
                Fill in the details
                to generate the hotel
                voucher.
              </p>

            </div>

          )}

        </div>

      </div>


      {/* =====================================================
          PRINT VERSION
      ===================================================== */}

      {createPortal(
        <div className="print-only">

          <PrintableVoucher
            booking={booking}
            hotelBookingReference={hotelBookingReference}
            amendmentReference={
              amendmentDetails?.amendmentReference || ""
            }
            amendmentReason={amendmentReason}
          />

        </div>,

        document.body
      )}

    </>
  );
}
