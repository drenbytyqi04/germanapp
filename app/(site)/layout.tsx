import Link from "next/link";
import { SiteHeader, siteLinks } from "@/components/site-header";
import { sq } from "@/messages/sq";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:p-4">
        {sq.nav.skip}
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <footer className="mt-20 bg-ink text-cream [&_:focus-visible]:outline-gold">
        <div className="page flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-heading font-bold">{sq.site.name}</p>
          <ul className="-mx-2 flex flex-wrap">
            {[...siteLinks, { href: "/privatesia", label: sq.nav.privacy }].map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="inline-flex min-h-11 items-center px-2 underline-offset-4 hover:underline">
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
