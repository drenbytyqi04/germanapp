"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef } from "react";
import { register, type RegistrationState } from "@/app/(site)/regjistrohu/actions";
import { Button } from "@/components/ui/button";
import { Field, fieldClass, Select } from "@/components/ui/field";
import type { LeadField } from "@/lib/leads";
import { sq } from "@/messages/sq";

const t = sq.registration;

/** After the test the level and goal are known, so only the contact details are asked. */
export function RegistrationForm({ known }: { known?: { level: string; goal: string } }) {
  const [state, action, pending] = useActionState<RegistrationState, FormData>(register, { status: "idle" });
  const form = useRef<HTMLFormElement>(null);
  const thanks = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (state.status === "sent") thanks.current?.focus();
    if (state.status === "invalid") form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }, [state]);

  if (state.status === "sent") {
    return (
      <div className="flex flex-col gap-3 rounded-3xl bg-white p-6 text-ink sm:p-9">
        <h2 ref={thanks} tabIndex={-1} className="display text-5xl outline-none">
          {t.thanks}
        </h2>
        <p className="max-w-prose text-lg">{t.thanksText}</p>
      </div>
    );
  }

  const wrong = (field: LeadField) => state.status === "invalid" && state.fields.includes(field);
  const describe = (field: LeadField, id: string, hint = false) => ({
    id,
    "aria-invalid": wrong(field) || undefined,
    "aria-describedby": wrong(field) || hint ? `${id}-hint` : undefined,
  });

  return (
    <form
      ref={form}
      action={action}
      // Sent by hand, because React empties the form after an action and a mistake would cost all the typing.
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => action(data));
      }}
      noValidate
      className="flex flex-col gap-6 rounded-3xl bg-white p-6 text-ink sm:p-9"
    >
      <Field id="name" label={t.name} error={wrong("name") ? t.errors.name : undefined}>
        <input {...describe("name", "name")} name="name" autoComplete="name" maxLength={80} required className={fieldClass} />
      </Field>
      <Field id="phone" label={t.phone} hint={t.phoneHint} error={wrong("phone") ? t.errors.phone : undefined}>
        <input {...describe("phone", "phone", true)} name="phone" type="tel" autoComplete="tel" maxLength={40} required className={fieldClass} />
      </Field>
      {known ? (
        <>
          <input type="hidden" name="level" value={known.level} />
          <input type="hidden" name="goal" value={known.goal} />
          <input type="hidden" name="fromTest" value="1" />
        </>
      ) : (
        <>
          <Field id="level" label={t.level} error={wrong("level") ? t.errors.choose : undefined}>
            <Select {...describe("level", "level")} name="level" options={t.levels} placeholder={t.choose} required />
          </Field>
          <Field id="goal" label={t.goal} error={wrong("goal") ? t.errors.choose : undefined}>
            <Select {...describe("goal", "goal")} name="goal" options={sq.test.goals} placeholder={t.choose} required />
          </Field>
        </>
      )}
      <Field id="time" label={t.time}>
        <Select id="time" name="time" options={t.times} />
      </Field>

      <div hidden>
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="flex min-h-11 cursor-pointer items-start gap-3">
          <input
            {...describe("consent", "consent")}
            type="checkbox"
            name="consent"
            value="yes"
            required
            className="mt-0.5 size-6 shrink-0 accent-ink"
          />
          <span>{t.consent}</span>
        </label>
        {wrong("consent") && (
          <p id="consent-hint" className="font-semibold text-red">
            {t.errors.consent}
          </p>
        )}
        <Link href="/privatesia" className="inline-flex min-h-11 items-center self-start underline underline-offset-4">
          {t.privacy}
        </Link>
      </div>

      <div className="flex flex-col gap-3">
        <p role="alert" className="font-semibold text-red empty:hidden">
          {state.status === "failed" && t.errors.failed}
          {state.status === "limited" && t.errors.limited}
        </p>
        <Button type="submit" disabled={pending} className="sm:self-start">
          {pending ? t.sending : t.send}
        </Button>
      </div>
    </form>
  );
}
