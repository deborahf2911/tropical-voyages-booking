import { supabase } from "../lib/supabase";


export interface HotelReservationInput {
  booking_id: number;
  hotel_id: number;
  hotel_branch_id: number;

  hotel_booking_reference?: string;

  check_in: string;
  check_out: string;

  no_of_nights: number;

  room_type?: string;
  no_of_rooms: number;
  meal_plan?: string;

  rating?: number;

  billing_instructions?: string;
  special_requests?: string;

  amendment_count?: number;
  amendment_reference?: string;
  amendment_reason?: string;
  amended_at?: string;
}


/* =========================================================
   CREATE
   ========================================================= */

export async function createHotelReservation(
  reservation: HotelReservationInput
) {

  const { data, error } =
    await supabase
      .from("hotel_reservations")
      .insert(reservation)
      .select()
      .single();


  if (error) {

    console.error(
      "Hotel reservation save error:",
      error
    );

    throw error;
  }


  return data;
}


/* =========================================================
   UPDATE
   ========================================================= */

export async function updateHotelReservation(
  reservation_id: number,
  reservation: HotelReservationInput
) {

  const { data, error } =
    await supabase
      .from("hotel_reservations")
      .update(reservation)
      .eq(
        "reservation_id",
        reservation_id
      )
      .select()
      .single();


  if (error) {

    console.error(
      "Hotel reservation update error:",
      error
    );

    throw error;
  }


  return data;
}


/* =========================================================
   GET ALL
   ========================================================= */

export async function getHotelReservations() {

  const { data, error } =
    await supabase
      .from("hotel_reservations")
      .select(`
        *,
        bookings (
          booking_id,
          booking_reference,
          guest_name,
          nationality,
          adults,
          children,
          arrival_date,
          departure_date,
          flight_details,
          remarks
        ),
        hotels (
          hotel_id,
          hotel_name
        ),
        hotel_branches (
          branch_id,
          branch_name,
          hotel_address
        )
      `)
      .order(
        "created_at",
        {
          ascending: false,
        }
      );


  if (error) {

    console.error(
      "Failed to load hotel reservations:",
      error
    );

    throw error;
  }


  return data ?? [];
}


/* =========================================================
   GET BY BOOKING
   ========================================================= */

export async function getHotelReservationsByBookingId(
  bookingId: number
) {

  const { data, error } =
    await supabase
      .from("hotel_reservations")
      .select(`
        *,
        bookings (
          booking_id,
          booking_reference,
          guest_name,
          nationality,
          adults,
          children,
          arrival_date,
          departure_date,
          flight_details,
          remarks
        ),
        hotels (
          hotel_id,
          hotel_name
        ),
        hotel_branches (
          branch_id,
          branch_name,
          hotel_address
        )
      `)
      .eq(
        "booking_id",
        bookingId
      )
      .order(
        "created_at",
        {
          ascending: false,
        }
      );


  if (error) {

    console.error(
      "Failed to load booking hotel reservations:",
      error
    );

    throw error;
  }


  return data ?? [];
}


/* =========================================================
   GET NEXT AMENDMENT DETAILS
   ========================================================= */

export async function getNextHotelReservationAmendment(
  reservation_id: number
) {
  const { data, error } = await supabase
    .from("hotel_reservations")
    .select(`
      amendment_count,
      bookings (
        booking_reference
      )
    `)
    .eq("reservation_id", reservation_id)
    .single();

  if (error) {
    console.error("Failed to get amendment details:", error);
    throw error;
  }

  const amendmentCount = data.amendment_count ?? 0;
  const nextCount = amendmentCount + 1;

  // Convert 1 to A, 2 to B, 26 to Z, 27 to AA, etc.
  const getLetter = (number: number) => {
    let result = "";
    while (number > 0) {
      number--;
      result = String.fromCharCode(65 + (number % 26)) + result;
      number = Math.floor(number / 26);
    }
    return result;
  };

  const relatedBooking = data.bookings as unknown as
    | { booking_reference: string }
    | { booking_reference: string }[]
    | null;

  const bookingReference = Array.isArray(relatedBooking)
    ? relatedBooking[0]?.booking_reference
    : relatedBooking?.booking_reference;

  if (!bookingReference) {
    throw new Error("Booking reference could not be found.");
  }

  return {
    amendmentCount: nextCount,
    amendmentReference: `${bookingReference}/${getLetter(nextCount)}`,
  };
}


/* =========================================================
   CANCEL
   ========================================================= */

export async function cancelHotelReservation(
  reservation_id: number
) {

  const { data, error } =
    await supabase
      .from("hotel_reservations")
      .update({
        status: "cancelled",
      })
      .eq(
        "reservation_id",
        reservation_id
      )
      .select()
      .single();


  if (error) {

    console.error(
      "Failed to cancel hotel reservation:",
      error
    );

    throw error;
  }


  return data;
}