import { describe, expect, it } from "vitest";
import { bank } from "@/content/bank";
import { LEVELS } from "@/lib/test/adaptive";

const questions = bank.flatMap((b) => b.questions);
const topics = bank.flatMap((b) => b.topics);

describe("question bank", () => {
  it("covers every level in order with 24 questions", () => {
    expect(bank.map((b) => b.level)).toEqual([...LEVELS]);
    for (const { questions } of bank) expect(questions).toHaveLength(24);
  });

  it("has unique keys", () => {
    expect(new Set(questions.map((q) => q.key)).size).toBe(questions.length);
    expect(new Set(topics.map((t) => t.key)).size).toBe(topics.length);
  });

  it("links every question to a topic of its own level", () => {
    for (const { topics, questions } of bank) {
      for (const q of questions) expect(topics.map((t) => t.key), q.key).toContain(q.topic);
    }
  });

  it("has enough questions for two blocks per level without any recordings", () => {
    for (const { level, questions } of bank) {
      const count = (skill: string) => questions.filter((q) => q.skill === skill).length;
      expect(count("grammar"), level).toBeGreaterThanOrEqual(2);
      expect(count("word_order"), level).toBeGreaterThanOrEqual(2);
      expect(count("vocabulary"), level).toBeGreaterThanOrEqual(4);
      expect(count("reading"), level).toBeGreaterThanOrEqual(4);
    }
  });

  it.each(questions.map((q) => [q.key, q] as const))("%s is well formed", (_, q) => {
    expect(q.explanation.length).toBeGreaterThan(20);
    if (q.type === "order") {
      const words = (s: string) => s.toLowerCase().split(" ").sort().join(" ");
      const start = (s: string) => s.split(" ")[0];
      for (const sentence of q.accepted) {
        expect(sentence).not.toMatch(/[.,?!]/);
        expect(words(sentence)).toBe(words(q.accepted[0]!));
        expect(start(sentence)).toBe(start(q.accepted[0]!));
      }
      return;
    }
    if (q.type === "choice" || q.type === "cloze") {
      expect(q.prompt.split("___").length - 1, "gaps").toBeLessThanOrEqual(1);
    }
    if (q.type === "cloze") return;
    expect(new Set([q.correct, ...q.wrong]).size).toBe(3);
  });
});
