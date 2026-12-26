import "server-only";
import { cookies } from "next/headers";
import { z } from "zod";
import { evaluate, MAX_QUESTIONS, SELF_LEVELS, type TestProgress } from "./adaptive";
import { mark, pickQuestion, questionByKey, type Marked, type Question } from "./questions";

/**
 * Until the database is connected, a test lives only in the visitor's own browser,
 * in a cookie that scripts cannot read. It holds the given answers, never the correct ones.
 * Changing it by hand only changes that visitor's own result.
 */
const COOKIE = "gwp_test";
const MAX_AGE = 60 * 60 * 24 * 90;

export const GOALS = ["exam", "family", "work", "training", "studies", "general"] as const;
export const MAX_ANSWER_LENGTH = 40;

const schema = z.object({
  seed: z.string().max(20),
  selfLevel: z.enum(SELF_LEVELS),
  goal: z.enum(GOALS),
  answers: z.array(z.tuple([z.string(), z.string().max(MAX_ANSWER_LENGTH).nullable()])).max(MAX_QUESTIONS),
});

export type TestSession = z.infer<typeof schema>;

export async function readSession(): Promise<TestSession | null> {
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw) return null;
  try {
    const session = schema.parse(JSON.parse(raw));
    replay(session);
    return session;
  } catch {
    // Damaged, or from before a change to the question bank: start again.
    return null;
  }
}

export async function writeSession(session: TestSession) {
  (await cookies()).set(COOKIE, JSON.stringify(session), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/testi",
    maxAge: MAX_AGE,
  });
}

export type MarkedAnswer = Marked & { question: Question };

/** Marks every answer and says where the test stands. */
export function replay(session: TestSession): { marked: MarkedAnswer[]; progress: TestProgress } {
  const marked = session.answers.map(([key, answer]) => {
    const question = questionByKey(key);
    if (!question) throw new Error(`Unknown question: ${key}`);
    return { question, ...mark(question, answer, session.seed) };
  });
  const progress = evaluate(
    session.selfLevel,
    marked.map(({ question, correct }) => ({ level: question.level, correct })),
  );
  return { marked, progress };
}

/** The question to show now, or null when the test is finished. */
export function currentQuestion(session: TestSession): Question | null {
  const { progress } = replay(session);
  if (progress.done) return null;
  return pickQuestion(progress.level, new Set(session.answers.map(([key]) => key)), session.seed);
}
