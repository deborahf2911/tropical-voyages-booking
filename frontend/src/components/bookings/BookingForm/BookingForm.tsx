import type { Booking } from "../../../types/Booking";
import "./BookingForm.scss";
import { generateBookingReference } from "../../../utils/generateBookingReference";
import { useEffect, useState, useRef } from "react";
import { useLocation } from "react-router-dom";
import { getTravelAgents } from "../../../services/travelAgentService";
import { nationalities } from "../../../data/nationalities";
import {
  createBooking,
  updateBooking,
  getBookingByReference,
  createBookingService,
  type CreateBookingPayload,
  type BookingServiceType,
} from "../../../services/bookingService";

interface Props {
  booking: Booking;
  setBooking: React.Dispatch<React.SetStateAction<Booking>>;
}

export default function BookingForm({
  booking,
  setBooking,
}: Props) {
  const [travelAgents, setTravelAgents] = useState<any[]>([]);
  const [travelAgentSearch, setTravelAgentSearch] = useState("");
  const [showTravelAgentOptions, setShowTravelAgentOptions] =
  useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [notificationType, setNotificationType] = useState<"success" | "error">("success");

  const notificationTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const location = useLocation();

  const dismissNotification = () => {
    if (notificationTimer.current) {
      clearTimeout(notificationTimer.current);
      notificationTimer.current = null;
    }

    setSuccessMessage("");
  };

  const showNotification = (
    message: string,
    type: "success" | "error" = "success"
  ) => {
    if (notificationTimer.current) {
      clearTimeout(notificationTimer.current);
    }

    setNotificationType(type);
    setSuccessMessage(message);

    notificationTimer.current = setTimeout(() => {
      setSuccessMessage("");
      notificationTimer.current = null;
    }, type === "error" ? 6000 : 4000);
  };

  useEffect(() => {
    dismissNotification();
  }, [location.pathname]);

  useEffect(() => {
    return () => {
      if (notificationTimer.current) {
        clearTimeout(notificationTimer.current);
      }
    };
  }, []);

  const serviceType = booking.serviceType ?? "hotel";
  const isHotel = serviceType === "hotel";
  const isSafari = serviceType === "national-park-safaris";

  const currentServiceRemarks =
    booking.serviceRemarks?.[serviceType] ?? "";

  const currentServiceBillingInstructions =
    booking.serviceBillingInstructions?.[serviceType] ?? "";

  const currentServiceDate =
    booking.serviceDates?.[serviceType] ?? "";

  const currentServiceProvider =
    booking.serviceProviders?.[serviceType] ?? "";

  const handleServiceProviderChange = (provider: string) => {
    setBooking((prev) => ({
      ...prev,
      serviceProviders: {
        ...prev.serviceProviders,
        [serviceType]: provider,
      },
    }));
  };

  const handleServiceDateChange = (date: string) => {
    setBooking((prev) => ({
      ...prev,
      serviceDates: {
        ...prev.serviceDates,
        [serviceType]: date,
      },
    }));
  };

  const handleServiceRemarksChange = (remarks: string) => {
    setBooking((prev) => ({
      ...prev,
      serviceRemarks: {
        ...prev.serviceRemarks,
        [serviceType]: remarks,
      },
    }));
  };

  const handleServiceBillingInstructionsChange = (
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

  const serviceTitle: Record<string, string> = {
    hotel: "Hotel",
    "national-park-safaris": "National Park Safari",
    "boat-rides": "Boat Ride",
    "whale-watching": "Whale Watching",
    "water-sports": "Water Sports",
  };

  useEffect(() => {
    if (!isHotel) return;

    async function loadData() {
      try {
        const agentData = await getTravelAgents();
        setTravelAgents(agentData);
      } catch (error) {
        console.error("Failed to load travel agents:", error);
      }
    }

    loadData();
  }, [isHotel]);


  useEffect(() => {
    const selectedAgent = travelAgents.find(
      (agent) => agent.agent_id === booking.travelAgentId
    );

    setTravelAgentSearch(selectedAgent?.agent_name ?? "");
  }, [travelAgents, booking.travelAgentId]);
  
  
  const handleSaveBooking = async () => {
    try {
      const mainBooking: CreateBookingPayload = {
        booking_reference: booking.bookingReference.trim(),
        guest_name: booking.guestName.trim(),
        nationality: booking.nationality || null,
        travel_agent_id: booking.travelAgentId ?? null,
        adults: booking.adults,
        children: booking.children,
        arrival_date: booking.arrivalDate || null,
        departure_date: booking.departureDate || null,
        remarks: booking.remarks || null,
      };

      let savedBooking;

      // Save or reuse the main booking.
      if (booking.bookingId) {
        if (isHotel) {
          savedBooking = await updateBooking(
            booking.bookingId,
            mainBooking
          );
        } else {
          // Do not overwrite main booking details when
          // saving an additional service.
          const existingBooking = await getBookingByReference(
            mainBooking.booking_reference
          );

          if (
            existingBooking &&
            existingBooking.booking_id === booking.bookingId
          ) {
            savedBooking = existingBooking;
          } else {
            throw new Error(
              "The selected booking could not be verified. " +
              "Please check the booking reference."
            );
          }
        }
      } else {
        const existingBooking = await getBookingByReference(
          mainBooking.booking_reference
        );

        if (existingBooking) {
          savedBooking = isHotel
            ? await updateBooking(
                existingBooking.booking_id,
                mainBooking
              )
            : existingBooking;
        } else {
          savedBooking = await createBooking(mainBooking);
        }
      }

      // Keep the existing booking ID and all other form values.
      setBooking((prev) => ({
        ...prev,
        bookingId: savedBooking.booking_id,
      }));

      // Save service-specific details separately.
      // Hotel reservations continue through the existing workflow.
      if (!isHotel) {
        await createBookingService({
          booking_id: savedBooking.booking_id,
          service_type: serviceType as BookingServiceType,
          service_date: currentServiceDate || null,
          national_park_name: isSafari
            ? booking.nationalParkName || null
            : null,
          service_provider: isSafari ? null : currentServiceProvider || null,

          // Use this service's own billing instructions.
          billing_instructions:
            currentServiceBillingInstructions || null,

          // Use this service's own remarks.
          remarks: currentServiceRemarks || null,
        });
      }

      showNotification(
        isHotel
          ? "Booking saved successfully!"
          : "Service booking saved successfully!",
        "success"
      );

      return savedBooking;
    } catch (error) {
      console.error("Failed to save booking:", error);

      showNotification(
        "Failed to save booking. Please check the details and try again.",
        "error"
      );

      return null;
    }
  };
  
  const handleBooking = async () => {
    if (!booking.bookingReference || !booking.guestName.trim()) {
      showNotification(
        "Please enter the booking reference and guest name.",
        "error"
      );
      return;
    }

    if (isHotel) {
      if (
        !booking.nationality ||
        !booking.arrivalDate ||
        !booking.departureDate
      ) {
        showNotification(
          "Please complete the nationality, arrival date and departure date.",
          "error"
        );
        return;
      }

      if (booking.departureDate < booking.arrivalDate) {
        showNotification(
          "Departure date cannot be earlier than arrival date.",
          "error"
        );
        return;
      }
    } else {
      if (!currentServiceDate) {
        showNotification(
          `Please select the ${
            isSafari ? "safari date" : "service date"
          }.`,
          "error"
        );
        return;
      }

      if (isSafari && !booking.nationalParkName.trim()) {
        showNotification(
          "Please enter the national park name.",
          "error"
        );
        return;
      }

      if (!isSafari && !currentServiceProvider.trim()) {
        showNotification(
          "Please enter the service provider.",
          "error"
        );
        return;
      }
    }

    await handleSaveBooking();
  };

  return (
    <div className="booking-form-card">
      <div className="booking-header">
        <span>
          {isHotel
            ? "BOOKING DETAILS"
            : `${serviceTitle[serviceType]?.toUpperCase() ?? "SERVICE"} BOOKING DETAILS`}
        </span>
      </div>

      {successMessage && (
        <div
          className={`success-message ${notificationType === "error" ? "error" : ""}`}
          role={notificationType === "error" ? "alert" : "status"}
          aria-live="polite"
        >
          <span className="success-message-icon">
            {notificationType === "success" ? "✓" : "!"}
          </span>
          <span>{successMessage}</span>
          <button
            type="button"
            className="success-message-close"
            onClick={dismissNotification}
            aria-label="Dismiss notification"
          >
            ×
          </button>
        </div>
      )}

      <div className="form-grid">
        <div className="form-group">
          <label>Booking Reference</label>
          <input
            type="text"
            value={booking.bookingReference}
            readOnly
          />
        </div>

        {isHotel ? (
          <div className="form-group">
            <label>Nationality</label>

            <select
              value={booking.nationality}
              onChange={(e) => {
                const nationality = e.target.value;

                setBooking((prev) => ({
                  ...prev,
                  nationality,
                  bookingReference: nationality
                    ? generateBookingReference(nationality)
                    : prev.bookingReference,
                }));
              }}
            >
              <option value="">Select Nationality</option>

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
        ) : (
          <div className="form-group">
            <label>
              {isSafari ? "National Park Name" : "Service Provider"}
            </label>

            <input
              type="text"
              value={isSafari ? booking.nationalParkName : currentServiceProvider}
              onChange={(e) => {
                if (isSafari) {
                  setBooking((prev) => ({
                    ...prev,
                    nationalParkName: e.target.value,
                  }));
                } else {
                  handleServiceProviderChange(e.target.value);
                }
              }}
              placeholder={
                isSafari
                  ? "Enter national park name"
                  : "Enter service provider"
              }
            />
          </div>
        )}

        {isHotel ? (
          <>
            <div className="form-group">
              <label>Arrival Date</label>

              <input
                type="date"
                value={booking.arrivalDate}
                onChange={(e) =>
                  setBooking((prev) => ({
                    ...prev,
                    arrivalDate: e.target.value,
                  }))
                }
              />
            </div>

            <div className="form-group">
              <label>Departure Date</label>

              <input
                type="date"
                value={booking.departureDate}
                min={booking.arrivalDate || undefined}
                onChange={(e) =>
                  setBooking((prev) => ({
                    ...prev,
                    departureDate: e.target.value,
                  }))
                }
              />
            </div>
          </>
        ) : (
          <div className="form-group">
            <label>{isSafari ? "Safari Date" : "Service Date"}</label>

            <input
              type="date"
              value={currentServiceDate}
              onChange={(e) => handleServiceDateChange(e.target.value)}
            />
          </div>
        )}

        <div className="form-group full-width">
          <label>Guest Name</label>

          <input
            type="text"
            value={booking.guestName}
            onChange={(e) =>
              setBooking((prev) => ({
                ...prev,
                guestName: e.target.value,
              }))
            }
            placeholder="Enter guest name"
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
                const adults = Math.max(0, Number(e.target.value));

                setBooking((prev) => ({
                  ...prev,
                  adults,
                  pax: adults + prev.children,
                }));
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
                const children = Math.max(0, Number(e.target.value));

                setBooking((prev) => ({
                  ...prev,
                  children,
                  pax: prev.adults + children,
                }));
              }}
            />
          </div>
        </div>

        {isHotel ? (
          <>
            <div className="form-group full-width">
              <label>Travel Agent</label>

              <div className="searchable-select">
                <input
                  type="text"
                  value={travelAgentSearch}
                  onFocus={() => setShowTravelAgentOptions(true)}
                  onChange={(e) => {
                    setTravelAgentSearch(e.target.value);
                    setShowTravelAgentOptions(true);

                    setBooking((prev) => ({
                      ...prev,
                      travelAgentId: null,
                    }));
                  }}
                  onBlur={() => {
                    setTimeout(() => {
                      setShowTravelAgentOptions(false);
                    }, 150);
                  }}
                  placeholder="Search or select a travel agent..."
                />

                <button
                  type="button"
                  className="searchable-select-toggle"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() =>
                    setShowTravelAgentOptions((prev) => !prev)
                  }
                >
                  ▾
                </button>

                {showTravelAgentOptions && (
                  <div className="searchable-select-options">
                    {travelAgents
                      .filter((agent) =>
                        agent.agent_name
                          .toLowerCase()
                          .includes(travelAgentSearch.toLowerCase())
                      )
                      .map((agent) => (
                        <button
                          type="button"
                          key={agent.agent_id}
                          className="searchable-select-option"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => {
                            setTravelAgentSearch(agent.agent_name);
                            setBooking((prev) => ({
                              ...prev,
                              travelAgentId: Number(agent.agent_id),
                            }));
                            setShowTravelAgentOptions(false);
                          }}
                        >
                          {agent.agent_name}
                        </button>
                      ))}

                    {travelAgents.filter((agent) =>
                      agent.agent_name
                        .toLowerCase()
                        .includes(travelAgentSearch.toLowerCase())
                    ).length === 0 && (
                      <div className="searchable-select-empty">
                        No travel agents found
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="form-group full-width">
            <label>Billing Instructions</label>

            <textarea
              rows={4}
              value={currentServiceBillingInstructions}
              onChange={(e) =>
                handleServiceBillingInstructionsChange(e.target.value)
              }
              placeholder="Enter billing instructions"
            />
          </div>
        )}

        <div className="form-group full-width">
          <label>Remarks</label>

          <textarea
            rows={3}
            value={
              isHotel
                ? booking.remarks
                : currentServiceRemarks
            }
            onChange={(e) => {
              if (isHotel) {
                setBooking((prev) => ({
                  ...prev,
                  remarks: e.target.value,
                }));
              } else {
                handleServiceRemarksChange(e.target.value);
              }
            }}
            placeholder="Additional notes (optional)"
          />
        </div>
      </div>

      <button
        type="button"
        className="hotel-btn"
        onClick={handleBooking}
      >
        {isHotel
          ? "Book Hotel"
          : `Book ${serviceTitle[serviceType] ?? "Service"}`}
      </button>
    </div>
  );
}