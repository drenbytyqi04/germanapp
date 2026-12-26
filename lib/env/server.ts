import "server-only";
import { z } from "zod";
import { parseEnv } from "./parse";

// Add each server secret here in the phase that first uses it.
const schema = z.object({
  SUPABASE_SECRET_KEY: z.string().min(1),
});

/** Server secrets. Importing this file from browser code fails the build. */
export function serverEnv() {
  return parseEnv(schema, process.env);
}
