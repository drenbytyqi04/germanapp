import "server-only";
import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { demoExam } from "@/content/exam/b1";
import { serverEnv } from "@/lib/env/server";
import { countWithinLimit, withinRateLimit } from "@/lib/rate-limit";
import { databaseIsConnected } from "@/lib/supabase/connected";

const DAY = 24 * 60 * 60;
const VALID_SECONDS = 60 * 60;
/** Without a database only the free samples run, so there is nothing to protect. */
const UNLIMITED = "00000000-0000-0000-0000-000000000000";

/** Room for repeating each answer once and for a few lost connections. */
const CALLS_PER_EXAM = { transcribe: demoExam.studentTurns * 3, answer: demoExam.studentTurns * 2 };

function sign(value: string) {
  return createHmac("sha256", serverEnv().HASH_SALT).update(`exam-session:${value}`).digest("base64url");
}

/** A signed ticket for one demo exam, or null when this visitor has used today's. */
export async function openExamSession(): Promise<string | null> {
  if (!databaseIsConnected()) return UNLIMITED;
  if (!(await withinRateLimit("exam", demoExam.demosPerDay, DAY))) return null;
  const value = `${randomUUID()}.${Math.floor(Date.now() / 1000) + VALID_SECONDS}`;
  return `${value}.${sign(value)}`;
}

/** The session behind a ticket, or null when it is forged or too old. */
export function readExamSession(ticket: string): string | null {
  if (!databaseIsConnected()) return UNLIMITED;
  const [id, expires, signature, ...rest] = ticket.split(".");
  if (!id || !expires || !signature || rest.length > 0) return null;
  const given = Buffer.from(signature);
  const right = Buffer.from(sign(`${id}.${expires}`));
  if (given.length !== right.length || !timingSafeEqual(given, right)) return null;
  return Number(expires) > Date.now() / 1000 ? id : null;
}

/** Counts one call in this exam, so that one ticket cannot be used without end. */
export async function withinExamLimit(sessionId: string, kind: keyof typeof CALLS_PER_EXAM) {
  if (!databaseIsConnected()) return true;
  return countWithinLimit(`exam-${kind}:${sessionId}`, CALLS_PER_EXAM[kind], DAY);
}
