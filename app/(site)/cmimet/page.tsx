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
    <>
      <PageIntro title={sq.prices.title} />
      <div className="page py-14 lg:py-20">
      {school.prices ? (
        <ul className="grid gap-4 sm:grid-cols-2">
          {school.prices.map((row) => (
            <li key={row.course} className="flex flex-col gap-1 rounded-3xl bg-white p-7">
              <span className="font-heading text-3xl font-extrabold">{row.course}</span>
              <span className="text-2xl font-semibold">{row.price}</span>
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
    </>
  );
}
