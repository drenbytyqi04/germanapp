import "server-only";
import { createHmac } from "node:crypto";
import { headers } from "next/headers";
import { serverEnv } from "@/lib/env/server";
import { createServiceClient } from "@/lib/supabase/service";

/**
 * Counts one attempt by this visitor and says whether it is allowed.
 * Only a salted hash of the address is stored. Refuses when the database does not answer.
 */
export async function withinRateLimit(action: string, limit: number, windowSeconds: number) {
  // Vercel overwrites this header, so visitors cannot choose their own address.
  const address = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const hash = createHmac("sha256", serverEnv().HASH_SALT).update(`${action}:${address}`).digest("hex");
  const { data, error } = await createServiceClient().rpc("take_rate_limit", {
    p_key_hash: hash,
    p_limit: limit,
    p_window_seconds: windowSeconds,
  });
  if (error) {
    console.error("Rate limit check failed", error.code);
    return false;
  }
  return data;
}
