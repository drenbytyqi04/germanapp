"use server";

import { notFound } from "next/navigation";
import { z } from "zod";
import { demoExam, demoTasks } from "@/content/exam/b1";
import { BudgetReached, metered } from "@/lib/ai/usage";
import { evaluateExam, type ExamResult } from "@/lib/exam/evaluate";
import { sampleExamModel as model } from "@/lib/exam/sample";
import { turnSchema, type Turn } from "@/lib/exam/schema";
import { openExamSession, readExamSession, withinExamLimit } from "@/lib/exam/session";
import { examIsOpen } from "@/lib/stage";
import { topics } from "@/lib/test/questions";

const inputSchema = z.object({
  ticket: z.string().max(200),
  taskKey: z.enum(demoTasks.map((task) => task.key)),
  // Starts with the examiner and alternates, so it always holds one examiner line per answer.
  turns: z
    .array(turnSchema)
    .min(2)
    .max(demoExam.studentTurns * 2)
    .refine((turns) => turns.length % 2 === 0)
    .refine((turns) => turns.every((turn, i) => turn.speaker === (i % 2 ? "student" : "examiner"))),
});

/** Opens one demo exam. Returns null when this visitor has used today's. */
export async function startExam(): Promise<string | null> {
  if (!examIsOpen) notFound();
  return openExamSession();
}

export type ExamReply =
  | { status: "ok"; line: string; result: ExamResult | null }
  /** The ticket is used up or too old. */
  | { status: "expired" }
  | { status: "budget" };

/** Takes the conversation so far, ending with the student, and returns the examiner's answer. */
export async function answerExaminer(ticket: string, taskKey: string, turns: Turn[]): Promise<ExamReply> {
  if (!examIsOpen) notFound();
  const input = inputSchema.parse({ ticket, taskKey, turns });
  const session = readExamSession(input.ticket);
  if (!session || !(await withinExamLimit(session, "answer"))) return { status: "expired" };

  const task = demoTasks.find((t) => t.key === input.taskKey)!;
  const last = input.turns.length === demoExam.studentTurns * 2;
  try {
    const [line, result] = await Promise.all([
      metered("exam_turn", session, model, () => model.nextTurn({ task, turns: input.turns, last })),
      last
        ? evaluateExam(
            () => metered("exam_evaluation", session, model, () => model.evaluate({ task, turns: input.turns })),
            input.turns,
            new Set(topics.map((topic) => topic.key)),
          )
        : null,
    ]);
    return { status: "ok", line, result };
  } catch (error) {
    if (error instanceof BudgetReached) return { status: "budget" };
    throw error;
  }
}
