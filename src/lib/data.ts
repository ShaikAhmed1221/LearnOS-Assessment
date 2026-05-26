import { createSupabaseServerClient } from "./supabase/server";
import type { Course } from "@/types";

/**
 * Fetches all courses ordered by creation date.
 * Run exclusively in Server Components — never imported in client code.
 */
export async function getCourses(): Promise<{
  data: Course[] | null;
  error: string | null;
}> {
  try {
    const supabase = createSupabaseServerClient();

    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) {
      console.error("[getCourses] Supabase error:", error.message);
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[getCourses] Unexpected error:", message);
    return { data: null, error: message };
  }
}
