import { supabase } from "../lib/supabase";

export async function createBooking(booking: {
  booking_reference: string;
  guest_name: string;
  nationality: string;
  travel_agent_id: number | null;
  adults: number;
  children: number;
  arrival_date: string;
  departure_date: string;
  flight_details: string;
  remarks: string;
}) {
  const { data, error } = await supabase
    .from("bookings")
    .insert([booking])
    .select()
    .single();

  if (error) {
    console.error(error);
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
    console.error(error);
    return [];
  }

  return data;
}