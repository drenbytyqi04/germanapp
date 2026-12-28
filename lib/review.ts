import "server-only";
import { createHash } from "node:crypto";
import { z } from "zod";
import { bank } from "@/content/bank";
import type { QuestionSource, TopicSource } from "@/content/bank/types";
import type { Level } from "@/lib/test/adaptive";

export const MAX_COMMENT = 2000;

export const reviewSchema = z.object({
  key: z.string().max(80),
  hash: z.string().regex(/^[0-9a-f]{64}$/),
  verdict: z.enum(["approved", "change"]),
  comment: z.string().trim().max(MAX_COMMENT).default(""),
});

export type ReviewItem = { key: string; level: Level; hash: string } & (
  | { kind: "question"; question: QuestionSource }
  | { kind: "topic"; topic: TopicSource }
);

/** Changes with every edit to the text. A recording is added later and does not change the text. */
function contentHash(content: QuestionSource | TopicSource) {
  const text = JSON.stringify(content, (name, value) => (name === "audio" ? undefined : value));
  return createHash("sha256").update(text).digest("hex");
}

/** Everything the teacher checks: each question, then the help and exercises of each topic. */
export const reviewItems: ReviewItem[] = bank.flatMap(({ level, questions, topics }) => [
  ...questions.map((question) => ({
    kind: "question" as const,
    key: question.key,
    level,
    hash: contentHash(question),
    question,
  })),
  ...topics.map((topic) => ({ kind: "topic" as const, key: topic.key, level, hash: contentHash(topic), topic })),
]);

export function reviewItem(key: string) {
  return reviewItems.find((item) => item.key === key);
}

export type Review = { item_key: string; content_hash: string; verdict: string; comment: string };
export const REVIEW_STATES = ["open", "change", "approved"] as const;
export type ReviewStateName = (typeof REVIEW_STATES)[number];

/** A verdict counts only for the text it was given for. An edited text is open again. */
export function reviewState(item: ReviewItem, review: Review | undefined): ReviewStateName {
  if (!review || review.content_hash !== item.hash) return "open";
  return review.verdict === "approved" ? "approved" : "change";
}
