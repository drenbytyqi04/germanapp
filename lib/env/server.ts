import "server-only";
import { z } from "zod";
import { parseEnv } from "./parse";

// Add each server secret here in the phase that first uses it.
const schema = z.object({
  SUPABASE_SECRET_KEY: z.string().min(1),
  /** Mixed into hashed visitor addresses. */
  HASH_SALT: z.string().min(16),
  /** What all AI calls together may cost in a day. Without it only free samples run. */
  AI_DAILY_BUDGET_EUR: z.preprocess((value) => value || 0, z.coerce.number().min(0).max(1000)),
});

/** Server secrets. Importing this file from browser code fails the build. */
export function serverEnv() {
  return parseEnv(schema, process.env);
}

/** Millionths of a euro. */
export function aiDailyBudgetMicros() {
  return Math.round(serverEnv().AI_DAILY_BUDGET_EUR * 1e6);
}
