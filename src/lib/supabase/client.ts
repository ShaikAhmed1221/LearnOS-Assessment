import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "@/types";

/**
 * Creates a Supabase client for use in Client Components.
 * Safe to call multiple times — memoized internally by @supabase/ssr.
 */
export function createSupabaseBrowserClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
