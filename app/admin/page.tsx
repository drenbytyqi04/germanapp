import { redirect } from "next/navigation";
import { requireStaff } from "@/lib/staff";

export default async function AdminPage() {
  const { isAdmin } = await requireStaff();
  redirect(isAdmin ? "/admin/kerkesat" : "/admin/pyetjet");
}
