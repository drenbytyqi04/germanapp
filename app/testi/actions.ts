"use server";

import { randomBytes } from "node:crypto";
import { redirect } from "next/navigation";
import { z } from "zod";
import { testIsOpen } from "@/lib/stage";
import { SELF_LEVELS } from "@/lib/test/adaptive";
import { currentQuestion, GOALS, MAX_ANSWER_LENGTH, readSession, writeSession } from "@/lib/test/session";
import { sq } from "@/messages/sq";

const startSchema = z.object({ selfLevel: z.enum(SELF_LEVELS), goal: z.enum(GOALS) });

export async function startTest(_previous: string | null, form: FormData): Promise<string | null> {
  if (!testIsOpen) return sq.test.closed;
  const input = startSchema.safeParse(Object.fromEntries(form));
  if (!input.success) return sq.test.missing;

  await writeSession({ ...input.data, seed: randomBytes(6).toString("base64url"), answers: [] });
  redirect("/testi/pyetjet");
}

const answerSchema = z.object({
  key: z.string().max(20),
  answer: z.string().trim().max(MAX_ANSWER_LENGTH).optional(),
  unknown: z.string().optional(),
});

export async function submitAnswer(_previous: string | null, form: FormData): Promise<string | null> {
  const session = await readSession();
  if (!testIsOpen || !session) redirect("/testi");

  const input = answerSchema.safeParse(Object.fromEntries(form));
  if (!input.success) return sq.question.needed;
  const { key, answer, unknown } = input.data;

  const question = currentQuestion(session);
  // A repeated tap or an old tab sends a question that is already answered: just show the current one.
  if (question?.key === key) {
    if (!unknown && !answer) return sq.question.needed;
    session.answers.push([key, unknown ? null : answer!]);
    await writeSession(session);
  }
  redirect(currentQuestion(session) ? "/testi/pyetjet" : "/testi/rezultati");
}
