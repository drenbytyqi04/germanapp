"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Mark, Wordmark } from "@/components/brand";
import { ButtonLink } from "@/components/ui/button";
import { sq } from "@/messages/sq";

type SiteLink = { href: string; label: string };

export function SiteHeader({ links }: { links: SiteLink[] }) {
  const pathname = usePathname();
  // Remembers the page it was opened on, so following a link closes the menu.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  return (
    <header
      className="bg-gold"
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpenOn(null);
      }}
    >
      <div className="page flex flex-wrap items-center justify-between gap-x-6 py-4">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2.5">
          <Mark />
          <Wordmark />
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpenOn(open ? null : pathname)}
          className="min-h-11 rounded-full border-2 border-ink px-4 font-semibold md:hidden"
        >
          {open ? sq.nav.close : sq.nav.open}
        </button>
        <nav
          id="menu"
          aria-label={sq.nav.label}
          className={`${open ? "flex" : "hidden"} w-full flex-col items-start gap-1 pt-6 pb-4 md:flex md:w-auto md:flex-row md:items-center md:gap-2 md:p-0`}
        >
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined}
              className="inline-flex min-h-12 items-center text-3xl font-semibold decoration-3 underline-offset-8 hover:underline aria-[current=page]:underline md:min-h-11 md:px-3 md:text-base"
            >
              {label}
            </Link>
          ))}
          <ButtonLink href="/testi" variant="dark" className="mt-4 md:mt-0 md:ml-3">
            {sq.nav.test}
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}
