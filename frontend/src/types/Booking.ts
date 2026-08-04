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

  hotelName: string;
  hotelAddress: string;
  roomType: string;
  mealPlan: string;
  checkIn: string;
  checkOut: string;
  remarks: string;
  noOfNights: number;
  noOfRooms: number;
}