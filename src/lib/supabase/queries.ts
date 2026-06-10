import type { Course } from "@/lib/types";
import { createClient } from "@/lib/supabase/server";
import { TABLES } from "@/lib/supabase/tables";

export async function getCourses(): Promise<Course[]> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error(
      "Missing Supabase environment variables. Check NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY."
    );
  }

  const supabase = await createClient();

  let data;
  let error;

  try {
    ({ data, error } = await supabase
      .from(TABLES.courses)
      .select("id, title, progress, icon_name, created_at")
      .order("created_at", { ascending: true }));
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unknown connection error";

    if (message.includes("fetch failed") || message.includes("ENOTFOUND")) {
      throw new Error(
        `Cannot reach Supabase at ${supabaseUrl}. Open your Supabase Dashboard and confirm the project is active, then copy a fresh Project URL and anon key from Settings → API into .env.local.`
      );
    }

    throw new Error(`Failed to fetch courses: ${message}`);
  }

  if (error) {
    if (error.code === "PGRST205") {
      throw new Error(
        `The "${TABLES.courses}" table was not found. Run supabase/seed.sql in your Supabase SQL Editor.`
      );
    }

    throw new Error(`Failed to fetch courses: ${error.message}`);
  }

  return data ?? [];
}
