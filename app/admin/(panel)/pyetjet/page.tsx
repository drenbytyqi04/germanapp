import type { Metadata } from "next";
import Link from "next/link";
import { QuestionText, TopicText } from "@/components/admin/bank-text";
import { ReviewForm } from "@/components/admin/review-form";
import { pillClass } from "@/components/ui/button";
import { REVIEW_STATES, reviewItems, reviewState, type Review } from "@/lib/review";
import { requireStaff } from "@/lib/staff";
import { LEVELS } from "@/lib/test/adaptive";
import { sq } from "@/messages/sq";

const t = sq.admin.review;

export const metadata: Metadata = { title: t.title };

export default async function ReviewPage({ searchParams }: PageProps<"/admin/pyetjet">) {
  const { supabase } = await requireStaff();
  const params = await searchParams;
  const level = LEVELS.find((value) => value === params.niveli) ?? LEVELS[0];
  const shown = REVIEW_STATES.find((value) => value === params.gjendja) ?? "open";

  const { data, error } = await supabase.from("content_reviews").select("item_key, content_hash, verdict, comment");
  if (error) {
    return (
      <p role="alert" className="font-semibold text-red">
        {t.loadFailed}
      </p>
    );
  }

  const reviews = new Map<string, Review>(data.map((review) => [review.item_key, review]));
  const items = reviewItems.map((item) => {
    const review = reviews.get(item.key);
    return { item, review, state: reviewState(item, review) };
  });
  const count = (inLevel: string, state: string) =>
    items.filter(({ item, state: is }) => item.level === inLevel && is === state).length;
  const visible = items.filter(({ item, state }) => item.level === level && state === shown);
  const total = items.filter(({ item }) => item.level === level).length;
  const approved = items.filter(({ state }) => state === "approved").length;
  const href = (nextLevel: string, state: string) => `/admin/pyetjet?niveli=${nextLevel}&gjendja=${state}`;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex max-w-prose flex-col gap-3">
        <h1 className="display text-5xl sm:text-6xl">{t.title}</h1>
        <p className="text-lg">{t.lead}</p>
        <ul className="list-disc pl-5">
          {t.checks.map((check) => (
            <li key={check}>{check}</li>
          ))}
        </ul>
        <p role="status" className="font-semibold">
          {t.progress(approved, items.length)}
        </p>
      </div>
      <div className="flex flex-col gap-3">
        <nav aria-label={t.levels} className="flex flex-wrap gap-2">
          {LEVELS.map((value) => (
            <Link key={value} href={href(value, "open")} aria-current={value === level ? "page" : undefined} className={pillClass}>
              {value}
              <span className="ml-2 font-normal">
                <span className="sr-only">{t.states.approved}: </span>
                {count(value, "approved")}/{items.filter(({ item }) => item.level === value).length}
              </span>
            </Link>
          ))}
        </nav>
        <nav aria-label={t.filter} className="flex flex-wrap gap-2">
          {REVIEW_STATES.map((state) => (
            <Link key={state} href={href(level, state)} aria-current={state === shown ? "page" : undefined} className={pillClass}>
              {t.states[state]} ({count(level, state)})
            </Link>
          ))}
        </nav>
      </div>
      {visible.length === 0 && (
        <p className="text-lg">{shown === "open" && total === count(level, "approved") ? t.levelDone(level) : t.empty[shown]}</p>
      )}
      <ul className="grid max-w-3xl gap-4">
        {visible.map(({ item, review, state }) => (
          <li key={item.key}>
            <article aria-labelledby={item.key} className="flex flex-col gap-5 rounded-3xl bg-white p-6 sm:p-8">
              {item.kind === "question" ? (
                <QuestionText question={item.question} />
              ) : (
                <TopicText topic={item.topic} />
              )}
              {review && state === "open" && (
                <p className="rounded-2xl bg-cream px-4 py-3">
                  {t.textChanged}
                  {review.comment && ` ${t.earlierComment} „${review.comment}“`}
                </p>
              )}
              <ReviewForm
                // A corrected text starts with an empty form.
                key={item.hash}
                itemKey={item.key}
                hash={item.hash}
                approved={state === "approved"}
                comment={state === "change" ? (review?.comment ?? "") : ""}
              />
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
