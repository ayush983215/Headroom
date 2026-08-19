"use server";

import { createClient } from "@/lib/supabase/server";

export async function joinWaitlist(email: string, source: string = "hero") {
  if (!email || !email.includes("@")) {
    return { success: false, error: "Please enter a valid email address" };
  }

  const supabase = await createClient();

  const { error } = await supabase.from("waitlist").insert({
    email: email.toLowerCase().trim(),
    source,
  });

  if (error) {
    if (error.code === "23505") {
      // Unique constraint violation
      return { success: false, error: "You're already on the waitlist!" };
    }
    console.error("Waitlist error:", error);
    return { success: false, error: "Something went wrong. Please try again." };
  }

  return { success: true };
}
