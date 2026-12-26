import { createBrowserClient } from "@supabase/ssr";
import { publicEnv } from "@/lib/env/public";

/** Supabase in the browser, limited by row level security. */
export function createClient() {
  const env = publicEnv();
  return createBrowserClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
}
