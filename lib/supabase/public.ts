import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/** True once NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set in .env.local. */
export const supabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);

/**
 * Anonymous client for reading public directory data (neighbourhoods, businesses, posts).
 * No cookies or session, so results can be cached. Signed-in clients come in Phase 1.
 */
export function publicClient(): SupabaseClient | null {
  if (!supabaseConfigured) return null;
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
