import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/page-intro";
import { Todo } from "@/components/todo";
import { school } from "@/content/school";
import { isLive } from "@/lib/stage";
import { sq } from "@/messages/sq";

export const metadata: Metadata = { title: sq.prices.title };

export default function PricesPage() {
  if (!school.prices && isLive) notFound();
  return (
    <div className="page flex flex-col gap-10">
      <PageIntro title={sq.prices.title} />
      {school.prices ? (
        <ul className="border-t-2 border-ink">
          {school.prices.map((row) => (
            <li key={row.course} className="grid gap-1 border-b-2 border-ink py-5 sm:grid-cols-3">
              <span className="font-heading text-xl font-bold">{row.course}</span>
              <span className="font-semibold">{row.price}</span>
              <span className="text-muted">
                {sq.prices.instalments}: {row.instalments}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <Todo what={sq.prices.missing} />
      )}
    </div>
  );
}
