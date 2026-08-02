export interface Booking {
  bookingReference: string;
  nationality: string;
  arrivalDate: string;
  departureDate: string;
  guestName: string;

  pax: number;
  adults: number;
  children: number;

  flightDetails: string;
  travelAgent: string;
}