import type { Booking } from "../../../types/Booking";
import "./BookingForm.scss";
import { generateBookingReference } from "../../../utils/generateBookingReference";

interface Props {
  booking: Booking;
  setBooking: React.Dispatch<React.SetStateAction<Booking>>;
}

export default function BookingForm({
  booking,
  setBooking,
}: Props) {
  return (
    <div className="booking-form-card">

      <div className="form-grid">

        <div className="form-group">
          <label>Booking Reference</label>
          <input
              type="text"
              value={booking.bookingReference}
              readOnly
          />
        </div>

        <div className="form-group">
          <label>Nationality</label>

          <select
            value={booking.nationality}
            onChange={(e) => {

              const nationality = e.target.value;

              setBooking({
                  ...booking,
                  nationality,
                  bookingReference:
                      generateBookingReference(nationality),
              });

          }}
          >
            <option value="">Select Nationality</option>
            <option>IN</option>
            <option>UK</option>
            <option>AU</option>
            <option>DE</option>
            <option>FR</option>
          </select>
        </div>

        <div className="form-group">
          <label>Arrival Date</label>

          <input
            type="date"
            value={booking.arrivalDate}
            onChange={(e) =>
              setBooking({
                ...booking,
                arrivalDate: e.target.value,
              })
            }
          />
        </div>

        <div className="form-group">
          <label>Departure Date</label>

          <input
            type="date"
            value={booking.departureDate}
            onChange={(e) =>
              setBooking({
                ...booking,
                departureDate: e.target.value,
              })
            }
          />
        </div>

        <div className="form-group full-width">
          <label>Guest Name</label>

          <input
            type="text"
            value={booking.guestName}
            onChange={(e) =>
              setBooking({
                ...booking,
                guestName: e.target.value,
              })
            }
          />
        </div>

        <div className="triple-row">

          <div className="form-group">
              <label>Number of Pax</label>

              <input
                  type="number"
                  value={booking.pax}
                  readOnly
              />
          </div>

          <div className="form-group">
              <label>Adults</label>

              <input
                  type="number"
                  min={0}
                  value={booking.adults}
                  onChange={(e) => {

                      const adults = Number(e.target.value);

                      setBooking({
                          ...booking,
                          adults,
                          pax: adults + booking.children,
                      });

                  }}
              />
          </div>

          <div className="form-group">
              <label>Children</label>

              <input
                  type="number"
                  min={0}
                  value={booking.children}
                  onChange={(e) => {

                      const children = Number(e.target.value);

                      setBooking({
                          ...booking,
                          children,
                          pax: booking.adults + children,
                      });

                  }}
              />
          </div>

          <div className="form-group full-width">
            <label>Flight Details</label>

            <textarea
                rows={4}
                value={booking.flightDetails}
                onChange={(e)=>
                    setBooking({
                        ...booking,
                        flightDetails:e.target.value
                    })
                }
            />
        </div>

        <div className="form-group full-width">
            <label>Travel Agent</label>

            <input
                type="text"
                value={booking.travelAgent}
                onChange={(e)=>
                    setBooking({
                        ...booking,
                        travelAgent:e.target.value
                    })
                }
            />
        </div>

        </div>

      </div>

      <button className="hotel-btn">
        Book Hotel
      </button>

    </div>
  );
}