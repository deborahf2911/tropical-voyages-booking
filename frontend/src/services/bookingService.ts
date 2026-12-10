
import { supabase } from "../lib/supabase";

export interface CreateBookingPayload {
  booking_reference: string;
  guest_name: string;
  nationality: string | null;
  travel_agent_id: number | null;
  adults: number;
  children: number;
  arrival_date: string | null;
  departure_date: string | null;
  flight_details: string | null;
  remarks: string | null;
}

export type BookingServiceType =
  | "national-park-safaris"
  | "boat-rides"
  | "whale-watching"
  | "water-sports";

export interface CreateBookingServicePayload {
  booking_id: number;
  service_type: BookingServiceType;
  service_date: string | null;
  national_park_name: string | null;
  service_provider: string | null;
  billing_instructions: string | null;
  remarks: string | null;
}

export async function createBooking(booking: CreateBookingPayload) {
  const { data, error } = await supabase
    .from("bookings")
    .insert([booking])
    .select()
    .single();

  if (error) {
    console.error("Failed to create booking:", error);
    throw error;
  }

  return data;
}

export async function updateBooking(
  bookingId: number,
  booking: CreateBookingPayload
) {
  const { data, error } = await supabase
    .from("bookings")
    .update(booking)
    .eq("booking_id", bookingId)
    .select()
    .single();

  if (error) {
    console.error("Failed to update booking:", error);
    throw error;
  }

  return data;
}

export async function getBookingByReference(bookingReference: string) {
  const { data, error } = await supabase
    .from("bookings")
    .select("*")
    .eq("booking_reference", bookingReference)
    .maybeSingle();

  if (error) {
    console.error("Failed to find booking by reference:", error);
    throw error;
  }

  return data;
}

export async function createBookingService(
  service: CreateBookingServicePayload
) {
  const { data, error } = await supabase
    .from("booking_services")
    .insert([service])
    .select()
    .single();

  if (error) {
    console.error("Failed to create booking service:", error);
    throw error;
  }

  return data;
}

export async function getBookingServices(bookingId: number) {
  const { data, error } = await supabase
    .from("booking_services")
    .select("*")
    .eq("booking_id", bookingId)
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Failed to load booking services:", error);
    throw error;
  }

  return data;
}

export async function getBookings() {
  const { data, error } = await supabase
    .from("bookings")
    .select(`
      *,
      travel_agents(agent_name)
    `)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to load bookings:", error);
    return [];
  }

  return data;
}

export async function getBookingById(bookingId: number) {
  const { data, error } = await supabase
    .from("bookings")
    .select(`
      *,
      travel_agents(agent_name)
    `)
    .eq("booking_id", bookingId)
    .single();

  if (error) {
    console.error("Failed to load booking:", error);
    throw error;
  }

  return data;
}