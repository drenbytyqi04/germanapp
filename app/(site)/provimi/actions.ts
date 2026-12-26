"use server";

import { notFound } from "next/navigation";
import { z } from "zod";
import { demoExam, demoTasks } from "@/content/exam/b1";
import { evaluateExam, type ExamResult } from "@/lib/exam/evaluate";
import { sampleExamModel } from "@/lib/exam/sample";
import { turnSchema, type Turn } from "@/lib/exam/schema";
import { examIsOpen } from "@/lib/stage";
import { topics } from "@/lib/test/questions";

const inputSchema = z.object({
  taskKey: z.enum(demoTasks.map((task) => task.key)),
  // Starts with the examiner and alternates, so it always holds one examiner line per answer.
  turns: z
    .array(turnSchema)
    .min(2)
    .max(demoExam.studentTurns * 2)
    .refine((turns) => turns.length % 2 === 0)
    .refine((turns) => turns.every((turn, i) => turn.speaker === (i % 2 ? "student" : "examiner"))),
});

export type ExamReply = { line: string; result: ExamResult | null };

/** Takes the conversation so far, ending with the student, and returns the examiner's answer. */
export async function answerExaminer(taskKey: string, turns: Turn[]): Promise<ExamReply> {
  if (!examIsOpen) notFound();
  const input = inputSchema.parse({ taskKey, turns });
  const task = demoTasks.find((t) => t.key === input.taskKey)!;
  const last = input.turns.length === demoExam.studentTurns * 2;

  const [line, result] = await Promise.all([
    sampleExamModel.nextTurn({ task, turns: input.turns, last }),
    last
      ? evaluateExam(sampleExamModel, task, input.turns, new Set(topics.map((topic) => topic.key)))
      : null,
  ]);
  return { line, result };
}
