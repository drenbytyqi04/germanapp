import type { Metadata } from "next";
import Link from "next/link";
import { LeadCard } from "@/components/admin/lead-card";
import { requireAdmin } from "@/lib/admin";
import { LEAD_STATUSES } from "@/lib/leads";
import { sq } from "@/messages/sq";

const t = sq.admin.leads;
const PAGE_SIZE = 50;

export const metadata: Metadata = { title: t.title };

export default async function LeadsPage({ searchParams }: PageProps<"/admin/kerkesat">) {
  const supabase = await requireAdmin();
  const params = await searchParams;
  const status = LEAD_STATUSES.find((value) => value === params.gjendja);
  const page = Math.min(Math.max(1, Math.trunc(Number(params.faqja)) || 1), 1000);

  let query = supabase
    .from("leads")
    .select("id, created_at, name, phone_e164, goal, level, from_test, preferred_time, status, notes", { count: "exact" })
    .order("created_at", { ascending: false })
    .range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);
  if (status) query = query.eq("status", status);
  const { data: leads, count, error } = await query;

  const href = (nextStatus: string | undefined, nextPage = 1) => {
    const search = new URLSearchParams();
    if (nextStatus) search.set("gjendja", nextStatus);
    if (nextPage > 1) search.set("faqja", String(nextPage));
    return `/admin/kerkesat${search.size ? `?${search}` : ""}`;
  };
  const pageLink = "inline-flex min-h-11 items-center font-semibold underline underline-offset-4";

  return (
    <div className="flex flex-col gap-8">
      <h1 className="display text-5xl sm:text-6xl">{t.title}</h1>
      <nav aria-label={t.filter} className="flex flex-wrap gap-2">
        {[undefined, ...LEAD_STATUSES].map((value) => (
          <Link
            key={value ?? "all"}
            href={href(value)}
            aria-current={value === status ? "page" : undefined}
            className="inline-flex min-h-11 items-center rounded-full border-2 border-ink px-4 font-semibold hover:bg-sand aria-[current=page]:bg-ink aria-[current=page]:text-cream"
          >
            {value ? t.statuses[value] : t.all}
          </Link>
        ))}
      </nav>
      {error ? (
        <p role="alert" className="font-semibold text-red">
          {t.loadFailed}
        </p>
      ) : (
        <>
          <p className="text-muted">{t.count(count ?? 0)}</p>
          {leads.length === 0 && <p className="text-lg">{status ? t.emptyFiltered : t.empty}</p>}
          <ul className="grid gap-4 lg:grid-cols-2">
            {leads.map((lead) => (
              <li key={lead.id}>
                <LeadCard lead={lead} />
              </li>
            ))}
          </ul>
          <div className="flex justify-between gap-4">
            {page > 1 && (
              <Link href={href(status, page - 1)} className={pageLink}>
                {t.newer}
              </Link>
            )}
            {(count ?? 0) > page * PAGE_SIZE && (
              <Link href={href(status, page + 1)} className={`ml-auto ${pageLink}`}>
                {t.older}
              </Link>
            )}
          </div>
        </>
      )}
    </div>
  );
}
