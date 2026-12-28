import "server-only";
import { PRIVACY_APPROVED } from "@/content/school";
import { isLive } from "@/lib/stage";
import { databaseIsConnected } from "@/lib/supabase/connected";

/** The live site collects names and numbers only after the privacy text is reviewed. */
export function registrationIsOpen() {
  return databaseIsConnected() && (PRIVACY_APPROVED || !isLive);
}
