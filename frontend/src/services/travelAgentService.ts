import { supabase } from "../lib/supabase";

export async function getTravelAgents() {
    const { data, error } = await supabase
        .from("travel_agents")
        .select("*")
        .order("agent_name");

    if (error) {
        console.error(error);
        return [];
    }

    return data;
}

export async function getTravelAgentById(agentId: number) {
  const { data, error } = await supabase
    .from("travel_agents")
    .select("*")
    .eq("agent_id", agentId)
    .single();

  if (error) {
    console.error("Failed to load travel agent:", error);
    return null;
  }

  return data;
}