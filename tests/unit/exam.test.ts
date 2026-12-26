import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { demoExam, demoTasks } from "@/content/exam/b1";
import { evaluateExam, percentOf, realMistakes } from "@/lib/exam/evaluate";
import { sampleExamModel, sampleSpeechToText } from "@/lib/exam/sample";
import { evaluationSchema, type ExamEvaluation, type Turn } from "@/lib/exam/schema";
import { topics } from "@/lib/test/questions";

const topicKeys = new Set(topics.map((topic) => topic.key));
const task = demoTasks[0]!;
const say = (text: string): Turn => ({ speaker: "student", text });
const long = say("wort ".repeat(40));
const sample = async () => evaluationSchema.parse(await sampleExamModel.evaluate({ task, turns: [] }));

beforeEach(() => void vi.spyOn(console, "error").mockImplementation(() => undefined));
afterEach(() => void vi.restoreAllMocks());

describe("percentOf", () => {
  const all = (score: number) => ({ task: score, interaction: score, vocabulary: score, grammar: score });
  it("runs from 0 to 100", () => {
    expect(percentOf(all(0))).toBe(0);
    expect(percentOf(all(5))).toBe(100);
  });
  it("follows the weights, whatever they add up to", () => {
    const scores = { task: 5, interaction: 0, vocabulary: 0, grammar: 0 };
    expect(percentOf(scores)).toBe(25);
    expect(percentOf(scores, { task: 3, interaction: 1, vocabulary: 1, grammar: 1 })).toBe(50);
  });
});

describe("realMistakes", () => {
  const check = async (said: string, topic: string, turns: Turn[]) => {
    const evaluation: ExamEvaluation = {
      ...(await sample()),
      mistakes: [{ said, correct: "x", explanation_sq: "x", topic }],
    };
    return realMistakes(evaluation, turns, topicKeys).length;
  };
  it("ignores case and punctuation", async () => {
    expect(await check("weil ich, MUSS arbeiten", "a2_word_order", [say("Nein, weil ich muss arbeiten.")])).toBe(1);
  });
  it("drops what the student never said", async () => {
    expect(await check("ich habe gegangen", "a2_perfekt", [say("Ich bin gegangen.")])).toBe(0);
    expect(await check("ich hab", "a1_verbs", [say("Ich habe Zeit.")])).toBe(0);
    expect(await check("?!", "a1_verbs", [say("Ich habe Zeit.")])).toBe(0);
  });
  it("drops the examiner's words, quotes across two answers and unknown topics", async () => {
    expect(await check("guten Tag", "a1_vocab", [{ speaker: "examiner", text: "Guten Tag!" }])).toBe(0);
    expect(await check("Zeit ich", "a1_vocab", [say("Keine Zeit"), say("Ich komme")])).toBe(0);
    expect(await check("Zeit", "made_up", [say("Zeit")])).toBe(0);
  });
});

describe("evaluateExam", () => {
  const run = (evaluate: () => Promise<unknown>, turns = [long]) =>
    evaluateExam({ ...sampleExamModel, evaluate }, task, turns, topicKeys);

  it("gives no score below 40 student words and does not call the model", async () => {
    const evaluate = vi.fn();
    const turns: Turn[] = [say("wort ".repeat(39)), { speaker: "examiner", text: "wort ".repeat(40) }];
    expect(await run(evaluate, turns)).toEqual({ status: "too_short" });
    expect(evaluate).not.toHaveBeenCalled();
  });
  it("retries once after a bad answer", async () => {
    const evaluate = vi.fn().mockResolvedValueOnce({ criteria: {} }).mockResolvedValueOnce(await sample());
    expect(await run(evaluate)).toMatchObject({ status: "scored", percent: 60 });
    expect(evaluate).toHaveBeenCalledTimes(2);
  });
  it("is pending after two failures", async () => {
    const evaluate = vi.fn().mockRejectedValue(new Error("down"));
    expect(await run(evaluate)).toEqual({ status: "pending" });
    expect(evaluate).toHaveBeenCalledTimes(2);
  });
  it.each([5.5, 6, -1, 3.5])("refuses a score of %s", async (score) => {
    const bad = await sample();
    bad.criteria.task.score = score;
    expect(await run(async () => bad)).toEqual({ status: "pending" });
  });
});

describe("the sample exam", () => {
  it("reaches a score and quotes only what was said", async () => {
    const turns: Turn[] = [];
    for (let i = 1; i <= demoExam.studentTurns; i++) {
      turns.push(say((await sampleSpeechToText(i).transcribe(new Blob(), { language: "de" })).text));
    }
    const result = await evaluateExam(sampleExamModel, task, turns, topicKeys);
    expect(result).toMatchObject({ status: "scored", percent: 60 });
    expect(result.status === "scored" && result.evaluation.mistakes).toHaveLength(4);
  });
});
