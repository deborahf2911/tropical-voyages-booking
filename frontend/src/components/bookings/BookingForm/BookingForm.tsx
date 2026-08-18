import type { Booking } from "../../../types/Booking";
import "./BookingForm.scss";
import { generateBookingReference } from "../../../utils/generateBookingReference";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getTravelAgents } from "../../../services/travelAgentService";
import { createBooking } from "../../../services/bookingService";
import { nationalities } from "../../../data/nationalities";

interface Props {
  booking: Booking;
  setBooking: React.Dispatch<React.SetStateAction<Booking>>;
}

export default function BookingForm({
  booking,
  setBooking,
}: Props) {
  const navigate = useNavigate();

  const [travelAgents, setTravelAgents] = useState<any[]>([]);

  useEffect(() => {
    async function loadData() {

        const agentData = await getTravelAgents();
        setTravelAgents(agentData);
    }

    loadData();
  }, []);

  const handleSaveBooking = async () => {
    try {
      const savedBooking = await createBooking({
        booking_reference: booking.bookingReference,
        guest_name: booking.guestName,
        nationality: booking.nationality,
        travel_agent_id: booking.travelAgentId,
        adults: booking.adults,
        children: booking.children,
        arrival_date: booking.arrivalDate,
        departure_date: booking.departureDate,
        flight_details: booking.flightDetails,
        remarks: booking.remarks,
      });

      setBooking((prev) => ({
        ...prev,
        bookingId: savedBooking.booking_id,
      }));

      alert("Booking saved successfully!");

      return savedBooking;
    } catch (err) {
      console.error(err);
      alert("Failed to save booking.");
      throw err;
    }
  };

  return (
    <div className="booking-form-card">

      <div className="booking-header">

          <div>

              <span>BOOKING DETAILS</span>


          </div>

      </div>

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
            <option value="">
              Select Nationality
            </option>

            {nationalities.map((nationality) => (
              <option
                key={nationality.code}
                value={nationality.code}
              >
                {nationality.name} ({nationality.code})
              </option>
            ))}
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

            <select
                value={booking.travelAgentId ?? ""}
                onChange={(e) =>
                  setBooking({
                    ...booking,
                    travelAgentId: e.target.value
                      ? Number(e.target.value)
                      : null,
                  })
                }
            >
                <option value="">Select Travel Agent</option>

                {travelAgents.map((agent) => (
                    <option
                        key={agent.agent_id}
                        value={agent.agent_id}
                    >
                        {agent.agent_name}
                    </option>
                ))}
            </select>
        </div>

        </div>

      </div>

      <button
        className="hotel-btn"
        onClick={async () => {
          if (
            !booking.bookingReference ||
            !booking.guestName ||
            !booking.nationality ||
            !booking.arrivalDate ||
            !booking.departureDate
          ) {
            alert("Please complete the booking details first.");
            return;
          }

          const saved = await handleSaveBooking();

          if (saved) {
            navigate("/vouchers");
          }
        }}
      >
        Book Hotel
      </button>

    </div>
  );
}