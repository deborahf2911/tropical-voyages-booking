import { supabase } from "../lib/supabase";

export async function getHotels() {
  const { data, error } = await supabase
    .from("hotels")
    .select("*")
    .order("hotel_name");

  if (error) {
    console.error("Supabase Error:", error);
    return [];
  }

  return data;
}

export async function getHotelBranches(hotelId: number) {
  const { data, error } = await supabase
    .from("hotel_branches")
    .select("*")
    .eq("hotel_id", hotelId)
    .order("branch_name");

  if (error) {
    console.error("Supabase Branch Error:", error);
    return [];
  }

  return data;
}