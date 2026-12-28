import { describe, expect, it } from "vitest";
import { bank } from "@/content/bank";
import { reviewItems, reviewSchema, reviewState } from "@/lib/review";

const item = reviewItems[0]!;
const review = { item_key: item.key, content_hash: item.hash, verdict: "approved", comment: "" };

describe("content review", () => {
  it("covers every question and topic once", () => {
    const keys = bank.flatMap(({ questions, topics }) => [...questions, ...topics].map(({ key }) => key));
    expect(reviewItems.map(({ key }) => key)).toEqual(keys);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("counts a verdict only for the text it was given for", () => {
    expect(reviewState(item, undefined)).toBe("open");
    expect(reviewState(item, review)).toBe("approved");
    expect(reviewState(item, { ...review, verdict: "change" })).toBe("change");
    expect(reviewState(item, { ...review, content_hash: "0".repeat(64) })).toBe("open");
  });

  it("refuses an unknown verdict", () => {
    const input = { key: item.key, hash: item.hash, verdict: "approved" };
    expect(reviewSchema.safeParse(input).success).toBe(true);
    expect(reviewSchema.safeParse({ ...input, verdict: "maybe" }).success).toBe(false);
  });
});
