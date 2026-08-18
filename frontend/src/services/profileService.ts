import { supabase } from "../lib/supabase";

export interface UserProfile {
  id: string;
  role: string;
  first_name:string;
  last_name:string;
  username: string;
}

export async function getProfile(userId: string) {
  const { data, error } = await supabase
    .from("profiles")
    .select("id, first_name, last_name, username, role")
    .eq("id", userId)
    .single();

  if (error) {
    console.error("Failed to load profile:", error);
    throw error;
  }

  return data as UserProfile;
}