import { useBooking } from "../../context/BookingContext";
import "./Vouchers.scss";
import voucherTopBg from "../../assets/images/voucher-top-bg.png";
import voucherBottom from "../../assets/images/voucher-bottom-image.png";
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
  MapPinned,
  MessageSquareText,
} from "lucide-react";

export default function Vouchers() {

    const { booking, setBooking } = useBooking();

    const formatDate = (date: string) => {

        if (!date) return "";

        return new Date(date).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });

    };

    return (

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
                        <label>Select Hotel<span className="required">*</span></label>

                        <select
                            required
                            value={booking.hotelName}
                            onChange={(e) =>
                                setBooking({
                                    ...booking,
                                    hotelName: e.target.value,
                                })
                            }
                        >
                            <option value="">Select Hotel</option>
                            <option>Jetwing Blue</option>
                            <option>Cinnamon Grand</option>
                            <option>Heritance Kandalama</option>
                            <option>Shangri-La Colombo</option>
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


                <button className="hotel-btn">

                    Confirm

                </button>

            </div>

            <div className="preview-card">

                <div className="preview-title">
                    <div className="preview-icon">
                        <Eye size={18}/>
                    </div>
                    <h2>Voucher Preview</h2>
                </div>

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

                            <div className="info-row">
                                <UserRound className="info-icon" size={22} />
                                <div>
                                    <span>Travel Agent</span>
                                    <strong>{booking.travelAgent}</strong>
                                </div>
                            </div>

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

          </div>

        </div>

    );

}