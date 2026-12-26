import { describe, expect, it } from "vitest";
import { evaluate, MAX_QUESTIONS, type Answer, type Level, type SelfLevel } from "@/lib/test/adaptive";

/** A block with the given number of correct answers, correct ones first. */
function block(level: Level, correct: number, size = 6): Answer[] {
  return Array.from({ length: size }, (_, i) => ({ level, correct: i < correct }));
}

function finalResult(self: SelfLevel, answers: Answer[]) {
  const progress = evaluate(self, answers);
  if (!progress.done) throw new Error("The test is not finished");
  return progress.result;
}

describe("start level", () => {
  it.each([
    ["nothing", "A1"],
    ["few_words", "A1"],
    ["simple_talks", "A2"],
    ["good", "B1"],
    ["fluent", "B2"],
  ] as const)("%s starts at %s", (self, level) => {
    expect(evaluate(self, [])).toEqual({ done: false, level, answered: 0 });
  });
});

describe("one block", () => {
  it.each([5, 6])("%i correct goes up", (n) => {
    expect(evaluate("simple_talks", block("A2", n))).toMatchObject({ done: false, level: "B1" });
  });
  it.each([0, 1, 2])("%i correct goes down", (n) => {
    expect(evaluate("simple_talks", block("A2", n))).toMatchObject({ done: false, level: "A1" });
  });
  it.each([3, 4])("%i correct gives a second block at the same level", (n) => {
    expect(evaluate("simple_talks", block("A2", n))).toMatchObject({ done: false, level: "A2" });
  });
  it("does not move on inside a block", () => {
    expect(evaluate("simple_talks", block("A2", 5, 5))).toMatchObject({ level: "A2", answered: 5 });
  });
});

describe("two blocks", () => {
  it("passes with 8 of 12", () => {
    expect(evaluate("simple_talks", [...block("A2", 4), ...block("A2", 4)])).toMatchObject({ level: "B1" });
  });
  it("fails with 7 of 12", () => {
    expect(evaluate("simple_talks", [...block("A2", 3), ...block("A2", 4)])).toMatchObject({ level: "A1" });
  });
});

describe("result", () => {
  it("recommends A1 when A1 is failed", () => {
    expect(finalResult("nothing", block("A1", 1))).toEqual({
      completedLevel: null,
      recommendedCourse: "A1",
      confidence: "low",
      answered: 6,
    });
  });
  it("stops going up when the level above has failed", () => {
    expect(finalResult("good", [...block("B1", 0), ...block("A2", 6)])).toMatchObject({
      completedLevel: "A2",
      recommendedCourse: "B1",
      confidence: "medium",
    });
  });
  it("stops going down when the level below has passed", () => {
    expect(finalResult("simple_talks", [...block("A2", 6), ...block("B1", 2)])).toMatchObject({
      completedLevel: "A2",
      recommendedCourse: "B1",
    });
  });
  it("has no course after B2", () => {
    expect(finalResult("fluent", block("B2", 6))).toMatchObject({
      completedLevel: "B2",
      recommendedCourse: null,
    });
  });
  it("is high confidence from 18 answers", () => {
    const answers = [...block("A1", 6), ...block("A2", 6), ...block("B1", 0)];
    expect(finalResult("nothing", answers)).toMatchObject({ completedLevel: "A2", confidence: "high" });
  });
});

describe("question limit", () => {
  const twoPassed = [...block("A1", 4), ...block("A1", 4), ...block("A2", 4), ...block("A2", 4)];

  it("passes at two thirds and lowers the confidence", () => {
    expect(finalResult("nothing", [...twoPassed, ...block("B1", 4)])).toEqual({
      completedLevel: "B1",
      recommendedCourse: "B2",
      confidence: "medium",
      answered: MAX_QUESTIONS,
    });
  });
  it("fails below two thirds", () => {
    expect(finalResult("nothing", [...twoPassed, ...block("B1", 3)])).toMatchObject({ completedLevel: "A2" });
  });
  it("lowers the confidence when the next level was never asked", () => {
    expect(finalResult("nothing", [...twoPassed, ...block("B1", 6)])).toMatchObject({
      completedLevel: "B1",
      confidence: "medium",
    });
  });
  it("stays high when the last answer settles the level", () => {
    expect(finalResult("nothing", [...twoPassed, ...block("B1", 0)])).toMatchObject({ confidence: "high" });
  });
});

describe("impossible histories", () => {
  it("rejects an answer at the wrong level", () => {
    expect(() => evaluate("nothing", block("B1", 1))).toThrow("Expected a A1 answer");
  });
  it("rejects answers after the end", () => {
    expect(() => evaluate("nothing", [...block("A1", 0), ...block("A1", 1)])).toThrow("after the test ended");
  });
});

it("always ends within the limit with a consistent result", () => {
  // Deterministic pseudo-random answers for every start level.
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (const self of ["nothing", "simple_talks", "good", "fluent"] as const) {
    for (let run = 0; run < 500; run++) {
      const skill = random();
      const answers: Answer[] = [];
      let progress = evaluate(self, answers);
      while (!progress.done) {
        answers.push({ level: progress.level, correct: random() < skill });
        progress = evaluate(self, answers);
      }
      expect(answers.length).toBeLessThanOrEqual(MAX_QUESTIONS);
      expect(answers.length % 6).toBe(0);
    }
  }
});
