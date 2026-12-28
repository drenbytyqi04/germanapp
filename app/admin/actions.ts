"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { LEAD_STATUSES, MAX_NOTES } from "@/lib/leads";
import { withinRateLimit } from "@/lib/rate-limit";
import { reviewItem, reviewSchema } from "@/lib/review";
import { currentStaff, requireAdmin, requireStaff } from "@/lib/staff";
import { databaseIsConnected } from "@/lib/supabase/connected";
import { createClient } from "@/lib/supabase/server";
import { sq } from "@/messages/sq";

const t = sq.admin;
const loginSchema = z.object({ email: z.email().max(200), password: z.string().min(1).max(200) });

export async function signIn(_previous: string | null, form: FormData): Promise<string | null> {
  if (!databaseIsConnected()) return t.login.failed;
  const input = loginSchema.safeParse(Object.fromEntries(form));
  if (!input.success) return t.login.failed;
  if (!(await withinRateLimit("sign-in", 10, 15 * 60))) return t.login.limited;

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(input.data);
  if (error) return t.login.failed;
  if (!(await currentStaff())) {
    await supabase.auth.signOut();
    return t.login.noAccess;
  }
  redirect("/admin");
}

export async function signOut() {
  if (databaseIsConnected()) await (await createClient()).auth.signOut();
  redirect("/admin/hyr");
}

const updateSchema = z.object({
  id: z.uuid(),
  status: z.enum(LEAD_STATUSES),
  notes: z.string().trim().max(MAX_NOTES),
});

export type SaveState = "idle" | "saved" | "failed";

export async function updateLead(_previous: SaveState, form: FormData): Promise<SaveState> {
  const supabase = await requireAdmin();
  const input = updateSchema.safeParse(Object.fromEntries(form));
  if (!input.success) return "failed";

  const { id, status, notes } = input.data;
  const { data, error } = await supabase.from("leads").update({ status, notes }).eq("id", id).select("id");
  if (error || !data.length) return "failed";
  revalidatePath("/admin/kerkesat");
  return "saved";
}

export async function deleteLead(_previous: SaveState, form: FormData): Promise<SaveState> {
  const supabase = await requireAdmin();
  const input = z.object({ id: z.uuid(), confirm: z.literal("yes") }).safeParse(Object.fromEntries(form));
  if (!input.success) return "failed";

  const { data, error } = await supabase.from("leads").delete().eq("id", input.data.id).select("id");
  if (error || !data.length) return "failed";
  revalidatePath("/admin/kerkesat");
  return "saved";
}

export type ReviewState = "idle" | "saved" | "failed" | "noComment" | "textChanged";

export async function saveReview(_previous: ReviewState, form: FormData): Promise<ReviewState> {
  const { supabase } = await requireStaff();
  const input = reviewSchema.safeParse(Object.fromEntries(form));
  if (!input.success) return "failed";

  const { key, hash, verdict, comment } = input.data;
  if (verdict === "change" && !comment) return "noComment";
  // Someone may have corrected the text while this page was open.
  if (reviewItem(key)?.hash !== hash) return "textChanged";

  const { error } = await supabase
    .from("content_reviews")
    .upsert(
      { item_key: key, content_hash: hash, verdict, comment: verdict === "change" ? comment : "" },
      { onConflict: "item_key" },
    );
  if (error) {
    console.error("Review was not saved", error.code);
    return "failed";
  }
  revalidatePath("/admin/pyetjet");
  return "saved";
}
