/**
 * The adaptive level test. Pure functions only: no database, no AI, no randomness.
 *
 * Questions come in blocks of six at one level. The answers given so far fully
 * determine what happens next, so the state is never stored separately.
 */
export const LEVELS = ["A1", "A2", "B1", "B2"] as const;
export type Level = (typeof LEVELS)[number];

export const SELF_LEVELS = ["nothing", "few_words", "simple_talks", "good", "fluent"] as const;
export type SelfLevel = (typeof SELF_LEVELS)[number];

export type Confidence = "low" | "medium" | "high";
export type Answer = { level: Level; correct: boolean };

export const BLOCK_SIZE = 6;
export const MAX_QUESTIONS = 30;

const START_LEVEL: Record<SelfLevel, Level> = {
  nothing: "A1",
  few_words: "A1",
  simple_talks: "A2",
  good: "B1",
  fluent: "B2",
};

export type TestResult = {
  /** Highest passed level, or null when none was passed. */
  completedLevel: Level | null;
  /** The course to take next, or null after B2: the visitor should contact the school. */
  recommendedCourse: Level | null;
  confidence: Confidence;
  answered: number;
};

export type TestProgress =
  | { done: false; level: Level; answered: number }
  | { done: true; result: TestResult };

function neighbour(level: Level, step: 1 | -1): Level | undefined {
  return LEVELS[LEVELS.indexOf(level) + step];
}

/** Replays the answers in order and says which level to ask next, or the final result. */
export function evaluate(selfLevel: SelfLevel, answers: readonly Answer[]): TestProgress {
  if (answers.length > MAX_QUESTIONS) throw new Error("Too many answers");

  const outcome: Partial<Record<Level, "passed" | "failed">> = {};
  let level = START_LEVEL[selfLevel];
  let seen = 0;
  let correct = 0;

  const finish = (cutShort: boolean): TestProgress => ({
    done: true,
    result: result(outcome, answers.length, cutShort),
  });

  for (const [index, answer] of answers.entries()) {
    if (answer.level !== level) throw new Error(`Expected a ${level} answer, got ${answer.level}`);
    seen += 1;
    if (answer.correct) correct += 1;

    let decided: "passed" | "failed" | undefined;
    if (seen === BLOCK_SIZE) {
      if (correct >= 5) decided = "passed";
      else if (correct <= 2) decided = "failed";
    } else if (seen === BLOCK_SIZE * 2) {
      decided = correct >= 8 ? "passed" : "failed";
    }

    const atLimit = index + 1 === MAX_QUESTIONS;
    if (!decided) {
      if (!atLimit) continue;
      outcome[level] = correct / seen >= 2 / 3 ? "passed" : "failed";
      return finish(true);
    }

    outcome[level] = decided;
    const next = neighbour(level, decided === "passed" ? 1 : -1);
    const finished = !next || outcome[next] !== undefined;
    if (finished || atLimit) {
      if (index + 1 !== answers.length) throw new Error("Answers continue after the test ended");
      return finish(!finished);
    }

    level = next;
    seen = 0;
    correct = 0;
  }

  return { done: false, level, answered: answers.length };
}

function result(
  outcome: Partial<Record<Level, "passed" | "failed">>,
  answered: number,
  cutShort: boolean,
): TestResult {
  const completedLevel = LEVELS.findLast((level) => outcome[level] === "passed") ?? null;
  const recommendedCourse = completedLevel ? (neighbour(completedLevel, 1) ?? null) : "A1";

  let confidence: Confidence = answered < 12 ? "low" : answered < 18 ? "medium" : "high";
  // The question limit stopped the test before the level was settled.
  if (cutShort && confidence === "high") confidence = "medium";

  return { completedLevel, recommendedCourse, confidence, answered };
}
