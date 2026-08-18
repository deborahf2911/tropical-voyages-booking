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

  special_requests?: string;
}

export async function createHotelReservation(
  reservation: HotelReservationInput
) {
  const { data, error } = await supabase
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