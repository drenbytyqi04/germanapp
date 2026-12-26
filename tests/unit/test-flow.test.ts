import { describe, expect, it } from "vitest";
import { bank } from "@/content/bank";
import { buildReport } from "@/lib/test/report";
import { mark, pickQuestion, questionByKey, toPublic, type Question } from "@/lib/test/questions";
import { currentQuestion, replay, type TestSession } from "@/lib/test/session";
import { MAX_QUESTIONS, SELF_LEVELS } from "@/lib/test/adaptive";

const get = (key: string) => questionByKey(key)!;

/** The stored form of a correct answer, worked out from what the browser sees. */
function solve(question: Question, seed: string): string {
  const shown = toPublic(question, seed);
  if (shown.type === "options" && "correct" in question) return String(shown.options.indexOf(question.correct));
  if (shown.type === "order" && question.type === "order") {
    const left: (string | null)[] = [...shown.words];
    return question.accepted[0]!
      .split(" ")
      .slice(1)
      .map((word) => {
        const index = left.indexOf(word);
        left[index] = null;
        return index;
      })
      .join(",");
  }
  if (question.type === "cloze") return question.accepted[0]!;
  throw new Error("Unexpected question");
}

function play(session: TestSession, answer: (q: Question, index: number) => string | null) {
  for (;;) {
    const question = currentQuestion(session);
    if (!question) return session;
    session.answers.push([question.key, answer(question, session.answers.length)]);
  }
}

const start = (selfLevel: TestSession["selfLevel"], seed = "s1"): TestSession => ({
  seed,
  selfLevel,
  goal: "exam",
  answers: [],
});

describe("mark", () => {
  it("accepts every question's own solution for several seeds", () => {
    for (const seed of ["a", "b", "c", "d"]) {
      for (const { key, type } of bank.flatMap((b) => b.questions)) {
        if (type === "listening") continue;
        expect(mark(get(key), solve(get(key), seed), seed), `${key} ${seed}`).toMatchObject({ correct: true });
      }
    }
  });

  it("never starts an order question already solved", () => {
    for (let seed = 0; seed < 200; seed++) {
      for (const { key, type } of bank.flatMap((b) => b.questions)) {
        if (type !== "order") continue;
        const shown = toPublic(get(key), String(seed));
        if (shown.type !== "order") throw new Error("Unexpected question");
        const asShown = shown.words.map((_, i) => i).join(",");
        expect(mark(get(key), asShown, String(seed)).correct, `${key} ${seed}`).toBe(false);
      }
    }
  });

  it("is kind about case, spaces and missing umlauts, but not about wrong forms", () => {
    const q = get("b1-g3");
    expect(mark(q, " Hätte ", "s").correct).toBe(true);
    expect(mark(q, "haette", "s").correct).toBe(true);
    expect(mark(q, "hatte", "s").correct).toBe(false);
  });

  it("counts no answer and unreadable answers as not known", () => {
    for (const [key, answer] of [
      ["a1-g1", null],
      ["a1-g1", "9"],
      ["a1-g4", "  "],
      ["a1-o1", "0,0,1,2"],
      ["a1-o1", "0"],
    ] as const) {
      expect(mark(get(key), answer, "s")).toMatchObject({ correct: false, given: null });
    }
  });
});

describe("toPublic", () => {
  it("sends neither explanations nor which answer is correct", () => {
    const shown = JSON.stringify(toPublic(get("a1-r1"), "s"));
    expect(shown).not.toContain(get("a1-r1").explanation);
    expect(shown).not.toContain("correct");
  });
  it("mixes the option order between questions", () => {
    const positions = bank
      .flatMap((b) => b.questions)
      .filter((q) => q.type === "choice")
      .map((q) => solve(get(q.key), "s"));
    expect(new Set(positions).size).toBe(3);
  });
});

describe("a whole test", () => {
  it("never repeats a question and keeps the cookie small", () => {
    for (const self of SELF_LEVELS) {
      for (let seed = 0; seed < 20; seed++) {
        const session = play(start(self, `seed${seed}`), (q, i) =>
          i % 3 === 2 ? "x".repeat(q.type === "cloze" ? 40 : 1) : solve(q, `seed${seed}`),
        );
        const keys = session.answers.map(([key]) => key);
        expect(new Set(keys).size).toBe(keys.length);
        expect(keys.length).toBeLessThanOrEqual(MAX_QUESTIONS);
        expect(encodeURIComponent(JSON.stringify(session)).length).toBeLessThan(3800);
      }
    }
  });

  it("asks two questions per skill group in each block", () => {
    const session = play(start("fluent"), () => null);
    const { marked } = replay(session);
    const report = buildReport(marked.slice(0, 6), { completedLevel: null, recommendedCourse: "A1", confidence: "low", answered: 6 });
    expect(report.skills.map((s) => s.answered)).toEqual([2, 2, 2]);
  });

  it("explains every mistake and always plans seven days", () => {
    for (const [self, answer] of [
      ["nothing", () => null],
      ["fluent", (q: Question) => solve(q, "s1")],
      ["good", (q: Question, i: number) => (i % 2 ? null : solve(q, "s1"))],
    ] as const) {
      const { marked, progress } = replay(play(start(self), answer));
      if (!progress.done) throw new Error("Not finished");
      const report = buildReport(marked, progress.result);
      expect(report.mistakes).toHaveLength(marked.filter((m) => !m.correct).length);
      expect(report.plan.map((d) => d.day)).toEqual([1, 2, 3, 4, 5, 6, 7]);
      const planned = report.plan.flatMap((d) => (d.kind === "learn" ? [d.topic] : []));
      expect(planned.slice(0, report.weakTopics.length)).toEqual(report.weakTopics.slice(0, 3));
    }
  });

  it("runs out of nothing at any level", () => {
    const used = new Set<string>();
    for (let i = 0; i < 12; i++) used.add(pickQuestion("B2", used, "s").key);
    expect(used.size).toBe(12);
  });
});
