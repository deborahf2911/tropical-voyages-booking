export interface Booking {
  bookingId: number | null;
  bookingReference: string;
  nationality: string;
  arrivalDate: string;
  departureDate: string;
  guestName: string;

  pax: number;
  adults: number;
  children: number;

  flightDetails: string;
  // travelAgent: string;

  hotelId: number | null;
  hotelName: string;
  hotelBranchId: number | null;
  hotelBranch: string;
  hotelAddress: string;
  
  roomType: string;
  mealPlan: string;
  checkIn: string;
  checkOut: string;
  remarks: string;
  noOfNights: number;
  noOfRooms: number;

  travelAgentId: number | null;
  rating: number;
}