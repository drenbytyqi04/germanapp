import "server-only";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import { databaseIsConnected } from "@/lib/supabase/connected";
import { createClient } from "@/lib/supabase/server";

/** The signed-in admin's database client, or null. The database checks the role again on every row. */
export const adminClient = cache(async () => {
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
  return profile?.role === "admin" && profile.active ? supabase : null;
});

/** For every admin page and action. */
export async function requireAdmin() {
  return (await adminClient()) ?? redirect("/admin/hyr");
}
