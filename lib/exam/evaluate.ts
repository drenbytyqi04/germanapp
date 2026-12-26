import { demoExam, type ExamTask } from "@/content/exam/b1";
import type { ExamModel } from "@/lib/ai/types";
import { CRITERIA, evaluationSchema, MIN_WORDS, type Criterion, type ExamEvaluation, type Turn } from "./schema";

export type ExamResult =
  | { status: "too_short" }
  /** The model failed twice. The transcript is still shown. */
  | { status: "pending" }
  | { status: "scored"; percent: number; evaluation: ExamEvaluation };

/** Lower case words separated by single spaces, so punctuation cannot hide a match. */
function words(text: string) {
  return text.normalize("NFC").toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
}

function studentTurns(turns: Turn[]) {
  return turns.filter((turn) => turn.speaker === "student").map((turn) => words(turn.text));
}

export function percentOf(scores: Record<Criterion, number>, weights: Record<Criterion, number> = demoExam.weights) {
  const total = CRITERIA.reduce((sum, key) => sum + weights[key], 0);
  const reached = CRITERIA.reduce((sum, key) => sum + (scores[key] / 5) * weights[key], 0);
  return Math.round((reached / total) * 100);
}

/** Keeps only mistakes the student really said, on a topic that exists. */
export function realMistakes(evaluation: ExamEvaluation, turns: Turn[], topics: ReadonlySet<string>) {
  const said = studentTurns(turns).map((turn) => ` ${turn.join(" ")} `);
  return evaluation.mistakes.filter((mistake) => {
    const quote = words(mistake.said).join(" ");
    return quote !== "" && topics.has(mistake.topic) && said.some((turn) => turn.includes(` ${quote} `));
  });
}

export async function evaluateExam(
  model: ExamModel,
  task: ExamTask,
  turns: Turn[],
  topics: ReadonlySet<string>,
): Promise<ExamResult> {
  if (studentTurns(turns).flat().length < MIN_WORDS) return { status: "too_short" };

  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const evaluation = evaluationSchema.parse(await model.evaluate({ task, turns }));
      const { criteria } = evaluation;
      return {
        status: "scored",
        percent: percentOf({
          task: criteria.task.score,
          interaction: criteria.interaction.score,
          vocabulary: criteria.vocabulary.score,
          grammar: criteria.grammar.score,
        }),
        evaluation: { ...evaluation, mistakes: realMistakes(evaluation, turns, topics) },
      };
    } catch (error) {
      // The name only: the message could quote what the student said.
      console.error(`Exam evaluation attempt ${attempt} failed:`, error instanceof Error ? error.name : "unknown");
    }
  }
  return { status: "pending" };
}
