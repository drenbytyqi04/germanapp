import { z } from "zod";
import { LEVELS } from "@/lib/test/adaptive";

export const LEAD_LEVELS = [...LEVELS, "above_B2", "unsure"] as const;
export const LEAD_GOALS = ["exam", "family", "work", "training", "studies", "general"] as const;
export const LEAD_TIMES = ["any", "morning", "afternoon", "evening"] as const;
export const LEAD_STATUSES = ["new", "contacted", "enrolled", "lost"] as const;
export const MAX_NOTES = 2000;

/** Turns "00383 44 000-000" into "+38344000000". A number without a country code stays invalid. */
export function toE164(phone: string) {
  return phone.replace(/[\s().\/-]/g, "").replace(/^00/, "+");
}

export const leadSchema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z
    .string()
    .max(40)
    .transform(toE164)
    .pipe(z.string().regex(/^\+[1-9][0-9]{7,14}$/)),
  goal: z.enum(LEAD_GOALS),
  level: z.enum(LEAD_LEVELS),
  time: z.enum(LEAD_TIMES),
  fromTest: z.literal("1").optional(),
  consent: z.literal("yes"),
});

export type LeadField = keyof z.input<typeof leadSchema>;
