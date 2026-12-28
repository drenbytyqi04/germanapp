"use server";

import { leadSchema, type LeadField } from "@/lib/leads";
import { withinRateLimit } from "@/lib/rate-limit";
import { registrationIsOpen } from "@/lib/registration";
import { createServiceClient } from "@/lib/supabase/service";
import { sq } from "@/messages/sq";

export type RegistrationState =
  | { status: "idle" | "sent" }
  | { status: "invalid"; fields: LeadField[] }
  | { status: "failed" | "limited" };

export async function register(_previous: RegistrationState, form: FormData): Promise<RegistrationState> {
  if (!registrationIsOpen()) return { status: "failed" };
  // People never see this field. Programs that fill in everything are told it worked.
  if (form.get("website")) return { status: "sent" };

  const input = leadSchema.safeParse(Object.fromEntries(form));
  if (!input.success) {
    return { status: "invalid", fields: [...new Set(input.error.issues.map((issue) => issue.path[0] as LeadField))] };
  }
  if (!(await withinRateLimit("register", 5, 60 * 60))) return { status: "limited" };

  const { name, phone, goal, level, time, fromTest } = input.data;
  const { error } = await createServiceClient().from("leads").insert({
    name,
    phone_e164: phone,
    goal,
    level,
    preferred_time: time,
    from_test: Boolean(fromTest),
    consent_text: sq.registration.consent,
  });
  if (error) {
    // The code only: the message could repeat what the visitor typed.
    console.error("Registration was not saved", error.code);
    return { status: "failed" };
  }
  return { status: "sent" };
}
