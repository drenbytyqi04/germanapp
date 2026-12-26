import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { school } from "@/content/school";
import { isLive } from "@/lib/stage";
import { sq } from "@/messages/sq";

/** Pages without content yet are left out of the live site's menus. */
const links = [
  { href: "/kurset", label: sq.nav.courses, ready: true },
  { href: "/cmimet", label: sq.nav.prices, ready: school.prices !== null },
  { href: "/rreth-nesh", label: sq.nav.about, ready: true },
  { href: "/kontakt", label: sq.nav.contact, ready: school.contact !== null },
]
  .filter((link) => link.ready || !isLive)
  .map(({ href, label }) => ({ href, label }));

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:p-4">
        {sq.nav.skip}
      </a>
      <SiteHeader links={links} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <footer className="on-dark bg-ink text-cream">
        <div className="page flex flex-col gap-10 py-14">
          <p className="display text-[13vw] lg:text-[9.5rem]">{sq.site.name}</p>
          <ul className="flex flex-wrap gap-x-6">
            {[...links, { href: "/privatesia", label: sq.nav.privacy }].map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  );
}
