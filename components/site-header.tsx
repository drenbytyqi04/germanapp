import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { school } from "@/content/school";
import { isLive } from "@/lib/stage";
import { sq } from "@/messages/sq";

/** Pages without content yet are left out of the live site's menus. */
export const siteLinks = [
  { href: "/kurset", label: sq.nav.courses, ready: true },
  { href: "/cmimet", label: sq.nav.prices, ready: school.prices !== null },
  { href: "/rreth-nesh", label: sq.nav.about, ready: true },
  { href: "/kontakt", label: sq.nav.contact, ready: school.contact !== null },
].filter((link) => link.ready || !isLive);

export function SiteHeader() {
  return (
    <header className="page flex flex-wrap items-center justify-between gap-x-6 py-4">
      <Link href="/" className="inline-flex min-h-11 items-center font-heading text-lg font-bold">
        {sq.site.name}
      </Link>
      <ButtonLink href="/testi" className="order-1 sm:order-2">
        {sq.nav.test}
      </ButtonLink>
      <nav aria-label={sq.nav.label} className="order-2 -mx-2 w-full sm:order-1 sm:ml-auto sm:w-auto">
        <ul className="flex flex-wrap">
          {siteLinks.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className="inline-flex min-h-11 items-center px-2 underline-offset-4 hover:underline">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
