import "server-only";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import { databaseIsConnected } from "@/lib/supabase/connected";
import { createClient } from "@/lib/supabase/server";

/** The signed-in staff member and their database client, or null. The database checks the role again on every row. */
export const currentStaff = cache(async () => {
  // Never decided at build time: every visit is checked.
  await connection();
  if (!databaseIsConnected()) notFound();
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data) return null;
  const { data: profile } = await supabase
    .from("profiles")
    .select("role, active")
    .eq("user_id", data.claims.sub)
    .maybeSingle();
  if (!profile?.active || (profile.role !== "admin" && profile.role !== "teacher")) return null;
  return { supabase, isAdmin: profile.role === "admin" };
});

/** For pages and actions that teachers and admins share. */
export async function requireStaff() {
  return (await currentStaff()) ?? redirect("/admin/hyr");
}

/** For pages and actions that only admins may use. */
export async function requireAdmin() {
  const staff = await requireStaff();
  return staff.isAdmin ? staff.supabase : redirect("/admin/pyetjet");
}
