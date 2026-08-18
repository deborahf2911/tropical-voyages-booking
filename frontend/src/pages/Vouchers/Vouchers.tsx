import { useBooking } from "../../context/BookingContext";
import "./Vouchers.scss";

import voucherTopBg from "../../assets/images/voucher-top-bg.png";
import voucherBottom from "../../assets/images/voucher-bottom-image.png";

import { createHotelReservation } from "../../services/hotelReservationService";

import PrintableVoucher from "../../components/vouchers/PrintableVoucher/PrintableVoucher";

import { useEffect, useState } from "react";

import { createPortal } from "react-dom";

import {
  getHotels,
  getHotelBranches,
} from "../../services/hotelService";

import {
  Eye,
  UserRound,
  Globe,
  CalendarDays,
  Users,
  Plane,
  Building2,
  BedDouble,
  UtensilsCrossed,
  CalendarCheck2,
  CalendarX2,
  MoonStar,
  MapPin,
  MapPinned,
  MessageSquareText,
  Star,
  Printer
} from "lucide-react";

export default function Vouchers() {
    const { booking, setBooking } = useBooking();
    
    const [hotels, setHotels] = useState<any[]>([]);
    
    const [hotelBranches, setHotelBranches] = useState<any[]>([]);

    const [hotelBookingReference, setHotelBookingReference] = useState("");
    
    const formatDate = (date: string) => {
        if (!date) return "-";
        
        return new Date(date).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };
    
    const isVoucherReady = 
    !!booking.hotelName 
    
    useEffect(() => {
        async function loadData() {
            const hotelData = await getHotels();
            setHotels(hotelData);
        }
        
        loadData();
    }, []);
    
    useEffect(() => {
        async function loadBranches() {
            if (!booking.hotelId) {
                setHotelBranches([]);
                return;
            }

        const branches = await getHotelBranches(booking.hotelId);

        console.log("Branches loaded:", branches);

        setHotelBranches(branches);
        }
        
        loadBranches();
    }, [booking.hotelId]);

    const handleConfirm = async () => {
        if (!booking.bookingId) {
            alert("Booking ID is missing.");
            return;
        }

        if (!booking.hotelId) {
            alert("Please select a hotel.");
            return;
        }

        if (!booking.hotelBranchId) {
            alert("Please select a hotel branch.");
            return;
        }

        if (!booking.checkIn || !booking.checkOut) {
            alert("Please select the check-in and check-out dates.");
            return;
        }

        if (booking.noOfRooms <= 0) {
            alert("Please enter the number of rooms.");
            return;
        }

        try {
            await createHotelReservation({
            booking_id: booking.bookingId,

            hotel_id: booking.hotelId,
            hotel_branch_id: booking.hotelBranchId,

            hotel_booking_reference:
                hotelBookingReference || undefined,

            check_in: booking.checkIn,
            check_out: booking.checkOut,

            no_of_nights: booking.noOfNights,

            room_type: booking.roomType || undefined,
            no_of_rooms: booking.noOfRooms,
            meal_plan: booking.mealPlan || undefined,

            rating: booking.rating || undefined,

            special_requests: booking.remarks || undefined,
            });

            alert("Hotel reservation saved successfully!");
        } catch (error) {
            console.error(
            "Failed to save hotel reservation:",
            error
            );

            alert("Failed to save hotel reservation.");
        }
        };
    

    return (
    <>
        <div className="vouchers-page">

            <div className="voucher-form-card">

                <div className="booking-header">

                    <div>

                        <span>HOTEL & BOOKING DETAILS</span>

                      
                    </div>

                </div>

                <div className="form-grid">

                  {/* HOTEL DETAILS */}

                    <div className="form-group full-width">
                    <label>
                        Select Hotel<span className="required">*</span>
                    </label>

                    <select
                    required
                    value={booking.hotelId ?? ""}
                    onChange={(e) => {
                        if (!e.target.value) {
                        setBooking({
                            ...booking,
                            hotelId: null,
                            hotelName: "",
                            hotelBranchId: null,
                            hotelBranch: "",
                            hotelAddress: "",
                        });

                        return;
                        }

                        const hotelId = Number(e.target.value);

                        const selectedHotel = hotels.find(
                        (hotel) => hotel.hotel_id === hotelId
                        );

                        setBooking({
                        ...booking,
                        hotelId,
                        hotelName: selectedHotel?.hotel_name || "",

                        // changing hotel means previous branch is no longer valid
                        hotelBranchId: null,
                        hotelBranch: "",
                        hotelAddress: "",
                        });
                    }}
                    >
                    <option value="">Select Hotel</option>

                    {hotels.map((hotel) => (
                        <option
                        key={hotel.hotel_id}
                        value={hotel.hotel_id}
                        >
                        {hotel.hotel_name}
                        </option>
                    ))}
                    </select>
                    </div>

                    <div className="form-group full-width">
                    <label>
                        Branch<span className="required">*</span>
                    </label>

                    <select
                        required
                        disabled={!booking.hotelId}
                        value={booking.hotelBranchId ?? ""}
                        onChange={(e) => {
                            if (!e.target.value) {
                            setBooking({
                                ...booking,
                                hotelBranchId: null,
                                hotelBranch: "",
                                hotelAddress: "",
                            });

                            return;
                            }

                            const branchId = Number(e.target.value);

                            const selectedBranch = hotelBranches.find(
                            (branch) => branch.branch_id === branchId
                            );

                            setBooking({
                            ...booking,
                            hotelBranchId: branchId,
                            hotelBranch: selectedBranch?.branch_name || "",
                            hotelAddress: selectedBranch?.hotel_address || "",
                            });
                        }}
                        >
                        <option value="">
                            {booking.hotelId
                            ? "Select Branch"
                            : "Select Hotel First"}
                        </option>

                        {hotelBranches.map((branch) => (
                            <option
                            key={branch.branch_id}
                            value={branch.branch_id}
                            >
                            {branch.branch_name}
                            </option>
                        ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Booking Reference</label>
                        <input
                            value={booking.bookingReference}
                            readOnly
                        />
                    </div>

                    <div className="form-group">
                        <label>Your Booking Reference (if any)</label>
                        <input
                            type="text"
                            value={hotelBookingReference}
                            onChange={(e) =>
                            setHotelBookingReference(e.target.value)
                            }
                        />
                    </div>

                    <div className="form-group">
                        <label>Check-in Date<span className="required">*</span></label>

                        <input
                            type="date"
                            required
                            value={booking.checkIn}
                            onChange={(e) =>
                                setBooking({
                                    ...booking,
                                    checkIn: e.target.value,
                                })
                            }
                        />
                    </div>

                    <div className="form-group">
                        <label>Check-out Date<span className="required">*</span></label>

                        <input
                            type="date"
                            required
                            value={booking.checkOut}
                            onChange={(e) =>
                                setBooking({
                                    ...booking,
                                    checkOut: e.target.value,
                                })
                            }
                        />
                    </div>

                    <div className="form-group">
                        <label>No. of Nights</label>
                        <input
                          type="number"
                          min={0}
                          value={booking.noOfNights}
                          onChange={(e) =>
                              setBooking({
                                  ...booking,
                                  noOfNights: Number(e.target.value),
                              })
                          }
                      />
                    </div>

                    {/* <div className="form-group full-width">
                        <label>Hotel Address</label>

                        <textarea
                            rows={3}
                            value={booking.hotelAddress}
                            onChange={(e) =>
                                setBooking({
                                    ...booking,
                                    hotelAddress: e.target.value,
                                })
                            }
                        />
                    </div> */}

                    <div className="form-group">
                        <label>Room Type</label>

                        <select
                            value={booking.roomType}
                            onChange={(e) =>
                                setBooking({
                                    ...booking,
                                    roomType: e.target.value,
                                })
                            }
                        >
                            <option value="">Select Room Type</option>
                            <option>Single</option>
                            <option>Double</option>
                            <option>Triple</option>
                            <option>Family</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>No. of Rooms<span className="required">*</span></label>
                        <input
                          type="number"
                          required
                          min={0}
                          value={booking.noOfRooms}
                          onChange={(e) =>
                              setBooking({
                                  ...booking,
                                  noOfRooms: Number(e.target.value),
                              })
                          }
                      />
                    </div>

                    <div className="form-group">
                        <label>Meal Plan</label>

                        <select
                            value={booking.mealPlan}
                            onChange={(e) =>
                                setBooking({
                                    ...booking,
                                    mealPlan: e.target.value,
                                })
                            }
                        >
                            <option value="">Select Meal Plan</option>
                            <option>BB</option>
                            <option>HB</option>
                            <option>FB</option>
                            <option>AI</option>
                        </select>
                    </div>

                    <div className="form-group full-width">
                        <label>Rating</label>

                        <div className="rating-input">
                            {[1, 2, 3, 4, 5].map((value) => (
                            <button
                                key={value}
                                type="button"
                                className={`rating-star ${
                                booking.rating >= value ? "active" : ""
                                }`}
                                onClick={() =>
                                setBooking({
                                    ...booking,
                                    rating: booking.rating === value ? 0 : value,
                                })
                                }
                                aria-label={`${value} star${value > 1 ? "s" : ""}`}
                            >
                                <Star
                                size={26}
                                fill={
                                    booking.rating >= value
                                    ? "currentColor"
                                    : "none"
                                }
                                />
                            </button>
                            ))}

                            <span className="rating-value">
                            {booking.rating
                                ? `${booking.rating}/5`
                                : "Not rated"}
                            </span>
                        </div>
                    </div>

                    <div className="form-group full-width">

                        <label>Special Requests / Notes to Hotel</label>

                        <textarea
                            rows={4}
                            value={booking.remarks}
                            onChange={(e) =>
                                setBooking({
                                    ...booking,
                                    remarks: e.target.value,
                                })
                            }
                        />

                    </div>

                </div>


                <div className="voucher-actions">

                    <button
                        className="hotel-btn"
                        onClick={handleConfirm}
                    >
                        Confirm
                    </button>

                    <button
                        className="print-voucher-btn"
                        type="button"
                        onClick={() => window.print()}
                        disabled={!isVoucherReady}
                    >
                        <div className="print-btn-icon">
                        <Printer size={19} />
                        </div>

                        <div className="print-btn-text">
                        <strong>Print Voucher</strong>
                        <span>Open printable reservation voucher</span>
                        </div>
                    </button>

                </div>

            </div>

            <div className="preview-card">

                <div className="preview-title">
                    <div className="preview-icon">
                        <Eye size={18}/>
                    </div>
                    <h2>Voucher Preview</h2>
                </div>

              {isVoucherReady ? (

              <div className="voucher-paper">

                  <div className="voucher-header">

                    <img
                        src={voucherTopBg}
                        className="voucher-header-bg"
                        alt=""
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
                                    <span>Arrival Date</span>
                                    <strong>{formatDate(booking.arrivalDate)}</strong>
                                </div>
                            </div>

                            <div className="info-row">
                                <Users className="info-icon" size={22} />
                                <div>
                                    <span>No. of Pax</span>
                                    <strong>
                                        {booking.adults} Adult{booking.adults !== 1 ? "s" : ""}
                                        {booking.children > 0 &&
                                            `, ${booking.children} Child${booking.children !== 1 ? "ren" : ""}`}
                                    </strong>
                                </div>
                            </div>

                        </div>

                        <div className="info-divider"></div>

                        <div className="info-column">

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

                            {/* <div className="info-row">
                                <UserRound className="info-icon" size={22} />
                                <div>
                                    <span>Travel Agent</span>
                                    <strong>{booking.travelAgent}</strong>
                                </div>
                            </div> */}

                        </div>

                    </div>

                    {/* HOTEL RESERVATION */}

                    <div className="info-grid">

                        <div className="info-column">

                            <div className="info-row">
                                <Building2 className="info-icon" size={22} />
                                <div>
                                    <span>Hotel</span>
                                    <strong>{booking.hotelName || "-"}</strong>
                                </div>
                            </div>

                            <div className="info-row">
                                <MapPin className="info-icon" size={22} />
                                <div>
                                    <span>Branch</span>
                                    <strong>{booking.hotelBranch || "-"}</strong>
                                </div>
                            </div>

                            <div className="info-row">
                                <BedDouble className="info-icon" size={22} />
                                <div>
                                    <span>Room Type</span>
                                    <strong>{booking.roomType || "-"}</strong>
                                </div>
                            </div>

                            <div className="info-row">
                                <UtensilsCrossed className="info-icon" size={22} />
                                <div>
                                    <span>Meal Plan</span>
                                    <strong>{booking.mealPlan || "-"}</strong>
                                </div>
                            </div>

                            <div className="info-row">
                                <CalendarCheck2 className="info-icon" size={22} />
                                <div>
                                    <span>Check In</span>
                                    <strong>{formatDate(booking.checkIn)}</strong>
                                </div>
                            </div>

                        </div>

                        <div className="info-divider"></div>

                        <div className="info-column">

                            <div className="info-row">
                                <CalendarX2 className="info-icon" size={22} />
                                <div>
                                    <span>Check Out</span>
                                    <strong>{formatDate(booking.checkOut)}</strong>
                                </div>
                            </div>

                            <div className="info-row">
                                <MoonStar className="info-icon" size={22} />
                                <div>
                                    <span>No. of Nights</span>
                                    <strong>{booking.noOfNights}</strong>
                                </div>
                            </div>

                            <div className="info-row">
                                <MapPinned className="info-icon" size={22} />
                                <div>
                                    <span>Hotel Address</span>
                                    <strong>{booking.hotelAddress || "-"}</strong>
                                </div>
                            </div>

                        </div>

                    </div>

                    <div className="info-row">
                        <Plane className="info-icon" size={22} />
                        <div>
                            <span>Flight Details</span>
                            <strong style={{ whiteSpace: "pre-wrap" }}>
                                {booking.flightDetails || "-"}
                            </strong>
                        </div>
                    </div>

                    <div className="info-row">
                        <MessageSquareText className="info-icon" size={22} />
                        <div>
                            <span>Remarks</span>
                            <strong style={{ whiteSpace: "pre-wrap" }}>
                                {booking.remarks || "-"}
                            </strong>
                        </div>
                    </div>

                    <div className="voucher-bottom">
                        <img
                            src={voucherBottom}
                            alt=""
                        />
                    </div>

                </div>


              </div>

              ) : (

                <div className="voucher-placeholder">

                    <h3>Voucher Preview</h3>

                    <p>
                        Fill in the details to generate the hotel voucher.
                    </p>

                </div>


                )}

          </div>

        </div>

    {/* PRINT VERSION - HIDDEN ON SCREEN */}
    {createPortal(
        <div className="print-only">
            <PrintableVoucher
            booking={booking}
            hotelBookingReference={hotelBookingReference}
            />
        </div>,
        document.body
    )}
    </>

    );

}