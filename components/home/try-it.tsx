"use client";

import { useState } from "react";
import { CorrectedWords } from "@/components/correction";
import { sq } from "@/messages/sq";

const t = sq.home.tryIt;

/** The product in one tap: answer, see the correction, read why in Albanian. */
export function TryIt() {
  const [picked, setPicked] = useState<string | null>(null);
  const correct = picked === t.right;

  return (
    <section aria-label={t.label} className="flex flex-col gap-6 rounded-3xl bg-white p-6 sm:p-9">
      <p className="text-muted">{t.label}</p>
      <p lang="de" className="font-heading text-3xl leading-snug font-bold sm:text-4xl">
        {t.before}{" "}
        {picked ? (
          <CorrectedWords wrong={correct ? null : picked} right={t.right} />
        ) : (
          <span aria-hidden className="inline-block w-20 border-b-4 border-ink" />
        )}{" "}
        {t.after}
      </p>
      <div className="grid grid-cols-2 gap-3" lang="de">
        {[t.wrong, t.right].map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={picked === option}
            onClick={() => setPicked(option)}
            className="min-h-14 rounded-2xl border-2 border-ink text-xl font-semibold hover:bg-sand aria-pressed:bg-ink aria-pressed:text-cream"
          >
            {option}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="min-h-30">
        {picked ? (
          <>
            <p className="font-semibold">{correct ? t.correct : t.incorrect}</p>
            <p className="text-pretty">{t.reason}</p>
          </>
        ) : (
          <p className="text-muted">{t.hint}</p>
        )}
      </div>
    </section>
  );
}
