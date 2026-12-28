import Link from "next/link";
import { signOut } from "@/app/admin/actions";
import { PanelNav } from "@/components/admin/panel-nav";
import { Mark } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { currentStaff } from "@/lib/staff";
import { sq } from "@/messages/sq";

/** Each page checks the role itself: a layout does not run again on every navigation. */
export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const staff = await currentStaff();
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="bg-gold">
        <div className="page flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4">
          <Link href="/admin" className="inline-flex min-h-11 items-center gap-2.5 text-xl font-semibold">
            <Mark />
            {sq.admin.title}
          </Link>
          <form action={signOut}>
            <Button type="submit" variant="secondary">
              {sq.admin.signOut}
            </Button>
          </form>
          {staff?.isAdmin && <PanelNav />}
        </div>
      </header>
      <main className="page flex-1 py-10 lg:py-14">{children}</main>
    </div>
  );
}
