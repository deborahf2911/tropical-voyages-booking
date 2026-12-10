export type ServiceType =
  | "hotel"
  | "national-park-safaris"
  | "boat-rides"
  | "whale-watching"
  | "water-sports";

export interface Booking {
  bookingId: number | null;
  bookingReference: string;
  guestName: string;
  nationality: string;

  // Booking category
  serviceType?: ServiceType;

  // Guest details
  pax: number;
  adults: number;
  children: number;

  // Dates
  arrivalDate: string;
  departureDate: string;
  serviceDate: string;

  // Service-specific details
  nationalParkName: string;
  serviceProvider: string;
  billingInstructions: string;

  // Hotel booking details
  hotelId: number | null;
  hotelName: string;
  hotelBranchId: number | null;
  hotelBranch: string;
  hotelAddress: string;
  hotelSpecialRequests: string;

  // Room details
  roomType: string;
  mealPlan: string;
  checkIn: string;
  checkOut: string;
  noOfNights: number;
  noOfRooms: number;

  // Other booking details
  flightDetails: string;
  remarks: string;
  travelAgentId: number | null;
  rating: number;

    // Separate remarks and billing instructions per service
  serviceRemarks?: Partial<Record<ServiceType, string>>;

  serviceBillingInstructions?: Partial<Record<ServiceType, string>>;

  // Separate dates for each service page
  serviceDates?: Partial<Record<ServiceType, string>>;

  // Separate service providers for each service page
  serviceProviders?: Partial<Record<ServiceType, string>>;
}