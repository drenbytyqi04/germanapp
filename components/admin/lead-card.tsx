"use client";

import { startTransition, useActionState } from "react";
import { deleteLead, updateLead } from "@/app/admin/actions";
import { Chevron } from "@/components/faq";
import { Button } from "@/components/ui/button";
import { Field, fieldClass, Select } from "@/components/ui/field";
import { MAX_NOTES } from "@/lib/leads";
import type { Database } from "@/lib/supabase/types";
import { whatsappLink } from "@/lib/whatsapp";
import { sq } from "@/messages/sq";

const t = sq.admin.leads;
type Lead = Omit<Database["public"]["Tables"]["leads"]["Row"], "consent_at" | "consent_text">;

// Browsers have no Albanian dates. The German format, 28.12.2026, 14:05, reads the same.
const date = new Intl.DateTimeFormat("de-DE", { dateStyle: "medium", timeStyle: "short", timeZone: "Europe/Tirane" });
const label = (labels: Record<string, string>, value: string) => labels[value] ?? value;

export function LeadCard({ lead }: { lead: Lead }) {
  const [saved, save, saving] = useActionState(updateLead, "idle");
  const [deleted, remove, deleting] = useActionState(deleteLead, "idle");

  return (
    <article className="flex flex-col gap-5 rounded-3xl bg-white p-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-2xl wrap-anywhere">{lead.name}</h2>
          <time dateTime={lead.created_at} className="text-muted">
            {date.format(new Date(lead.created_at))}
          </time>
        </div>
        <span className="rounded-full bg-gold px-3 py-1 font-semibold">{label(t.statuses, lead.status)}</span>
      </header>
      <a
        href={whatsappLink(lead.phone_e164)}
        target="_blank"
        rel="noreferrer"
        className="inline-flex min-h-11 items-center self-start text-lg font-semibold underline underline-offset-4"
      >
        {t.whatsapp} {lead.phone_e164}
      </a>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
        <dt className="text-muted">{t.level}</dt>
        <dd>
          {label(sq.registration.levels, lead.level)}
          {lead.from_test && ` (${t.fromTest})`}
        </dd>
        <dt className="text-muted">{t.goal}</dt>
        <dd>{label(sq.test.goals, lead.goal)}</dd>
        <dt className="text-muted">{t.time}</dt>
        <dd>{label(sq.registration.times, lead.preferred_time)}</dd>
      </dl>
      <form
        action={save}
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          startTransition(() => save(data));
        }}
        className="flex flex-col gap-4"
      >
        <input type="hidden" name="id" value={lead.id} />
        <Field id={`status-${lead.id}`} label={t.status}>
          <Select id={`status-${lead.id}`} name="status" options={t.statuses} defaultValue={lead.status} />
        </Field>
        <Field id={`notes-${lead.id}`} label={t.notes}>
          <textarea id={`notes-${lead.id}`} name="notes" rows={2} maxLength={MAX_NOTES} defaultValue={lead.notes} className={fieldClass} />
        </Field>
        <div className="flex flex-wrap items-center gap-4">
          <Button type="submit" disabled={saving}>
            {saving ? t.saving : t.save}
          </Button>
          <p role="status" className={saved === "failed" ? "font-semibold text-red" : "font-semibold"}>
            {!saving && saved === "saved" && t.saved}
            {!saving && saved === "failed" && t.failed}
          </p>
        </div>
      </form>
      <details className="group">
        <summary className="flex min-h-11 cursor-pointer items-center gap-2 text-red">
          {t.delete}
          <Chevron />
        </summary>
        <form action={remove} className="flex flex-col items-start gap-3 pt-2">
          <input type="hidden" name="id" value={lead.id} />
          <label className="flex min-h-11 items-center gap-3">
            <input type="checkbox" name="confirm" value="yes" required className="size-6 shrink-0 accent-ink" />
            {t.deleteConfirm}
          </label>
          <Button type="submit" variant="secondary" disabled={deleting}>
            {t.deleteButton}
          </Button>
          <p role="alert" className="font-semibold text-red empty:hidden">
            {deleted === "failed" && t.failed}
          </p>
        </form>
      </details>
    </article>
  );
}
