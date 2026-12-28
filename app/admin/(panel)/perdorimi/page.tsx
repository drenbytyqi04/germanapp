import type { Metadata } from "next";
import { AI_FEATURES } from "@/lib/ai/usage";
import { aiDailyBudgetMicros } from "@/lib/env/server";
import { schoolDay } from "@/lib/school-day";
import { requireAdmin } from "@/lib/staff";
import { sq } from "@/messages/sq";

const t = sq.admin.usage;
const DAYS = 30;

export const metadata: Metadata = { title: t.title };

const euros = (micros: number) =>
  new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 3 }).format(micros / 1e6);
const date = (day: string) => day.split("-").reverse().join(".");

export default async function UsagePage() {
  const supabase = await requireAdmin();
  const today = schoolDay();
  const { data, error } = await supabase
    .from("ai_usage_daily")
    .select("day, feature, calls, audio_seconds, cost_micros")
    .gt("day", schoolDay(DAYS))
    .order("day", { ascending: false });

  const budget = aiDailyBudgetMicros();
  const spent = (data ?? []).filter((row) => row.day === today).reduce((sum, row) => sum + row.cost_micros, 0);
  const share = budget > 0 ? Math.round((spent / budget) * 100) : 0;
  const days = [...new Set((data ?? []).map((row) => row.day))];

  return (
    <div className="flex flex-col gap-8">
      <h1 className="display text-5xl sm:text-6xl">{t.title}</h1>
      {error ? (
        <p role="alert" className="font-semibold text-red">
          {t.loadFailed}
        </p>
      ) : (
        <>
          <section className="flex max-w-xl flex-col gap-2 rounded-3xl bg-white p-6">
            <h2 className="font-heading text-2xl font-bold">{t.today}</h2>
            <p className="text-lg">{budget > 0 ? t.ofBudget(euros(spent), euros(budget), share) : t.noBudget}</p>
            {budget > 0 && share >= 80 && (
              <p role="alert" className="font-semibold text-red">
                {t.nearLimit}
              </p>
            )}
          </section>
          <section className="flex flex-col gap-4">
            <h2 className="display text-4xl">{t.lastDays(DAYS)}</h2>
            <p className="max-w-prose text-muted">{t.estimate}</p>
            {days.length === 0 && <p className="text-lg">{t.empty}</p>}
            <ul className="grid gap-4 lg:grid-cols-2">
              {days.map((day) => {
                const rows = data.filter((row) => row.day === day);
                return (
                  <li key={day} className="flex flex-col gap-3 rounded-3xl bg-white p-6">
                    <h3 className="flex justify-between gap-4 font-heading text-xl font-bold">
                      <span>{date(day)}</span>
                      <span>{euros(rows.reduce((sum, row) => sum + row.cost_micros, 0))}</span>
                    </h3>
                    <dl className="flex flex-col gap-2">
                      {AI_FEATURES.map((feature) => {
                        const row = rows.find((item) => item.feature === feature);
                        return (
                          row && (
                            <div key={feature} className="flex flex-wrap justify-between gap-x-4">
                              <dt>{t.features[feature]}</dt>
                              <dd className="text-muted">
                                {t.calls(row.calls)}
                                {row.audio_seconds > 0 && `, ${t.minutes(Math.ceil(row.audio_seconds / 60))}`},{" "}
                                {euros(row.cost_micros)}
                              </dd>
                            </div>
                          )
                        );
                      })}
                    </dl>
                  </li>
                );
              })}
            </ul>
          </section>
        </>
      )}
    </div>
  );
}
