import { createBrowserClient } from "@supabase/ssr";

import { env } from "@/env";
import type { Database } from "@/types/database.types";

/**
 * Supabase client for use in Client Components (runs in the browser).
 * Safe to call on every render — the library returns a singleton internally.
 */
export function createClient() {
  return createBrowserClient<Database>(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}
