import Link from "next/link";
import { signOut } from "@/app/admin/actions";
import { Mark } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { sq } from "@/messages/sq";

/** Each page calls requireAdmin itself: a layout does not run again on every navigation. */
export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="bg-gold">
        <div className="page flex items-center justify-between gap-4 py-4">
          <Link href="/admin/kerkesat" className="inline-flex min-h-11 items-center gap-2.5 text-xl font-semibold">
            <Mark />
            {sq.admin.title}
          </Link>
          <form action={signOut}>
            <Button type="submit" variant="secondary">
              {sq.admin.signOut}
            </Button>
          </form>
        </div>
      </header>
      <main className="page flex-1 py-10 lg:py-14">{children}</main>
    </div>
  );
}
