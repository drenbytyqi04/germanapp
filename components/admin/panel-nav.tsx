"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { sq } from "@/messages/sq";

const pages = [
  { href: "/admin/kerkesat", label: sq.admin.leads.title },
  { href: "/admin/pyetjet", label: sq.admin.review.title },
  { href: "/admin/perdorimi", label: sq.admin.usage.title },
];

/** Teachers have one page, so only admins see this. */
export function PanelNav() {
  const path = usePathname();
  return (
    <nav aria-label={sq.admin.pages} className="flex w-full flex-wrap gap-x-6">
      {pages.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          aria-current={path === href ? "page" : undefined}
          className="inline-flex min-h-11 items-center font-semibold underline-offset-8 hover:underline aria-[current=page]:underline aria-[current=page]:decoration-3"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
