import { z } from "zod";
import { demoExam } from "@/content/exam/b1";
import { BudgetReached, metered } from "@/lib/ai/usage";
import { sampleSpeechToText } from "@/lib/exam/sample";
import { readExamSession, withinExamLimit } from "@/lib/exam/session";
import { examIsOpen } from "@/lib/stage";

/** Vercel refuses request bodies above 4.5 MB; 90 seconds of speech stays far below this. */
const MAX_BYTES = 4_000_000;
/** Safari records mp4, Chrome and Firefox record webm or ogg. */
const AUDIO_TYPES = ["audio/mp4", "audio/webm", "audio/ogg"];

const answerNumber = z.coerce.number().int().min(1).max(demoExam.studentTurns);
const refuse = (status: number) => new Response(null, { status });

/** Turns one recording into text. The audio stays in memory and is never stored. */
export async function POST(request: Request) {
  if (!examIsOpen) return refuse(404);

  const session = readExamSession(request.headers.get("x-exam-ticket") ?? "");
  if (!session) return refuse(401);

  const number = answerNumber.safeParse(new URL(request.url).searchParams.get("nr"));
  if (!number.success) return refuse(400);

  const type = request.headers.get("content-type")?.split(";")[0]?.trim() ?? "";
  if (!AUDIO_TYPES.includes(type)) return refuse(415);
  if (Number(request.headers.get("content-length")) > MAX_BYTES) return refuse(413);

  const audio = await request.blob();
  if (audio.size === 0) return refuse(400);
  if (audio.size > MAX_BYTES) return refuse(413);

  if (!(await withinExamLimit(session, "transcribe"))) return refuse(429);
  try {
    const provider = sampleSpeechToText(number.data);
    const text = await metered("exam_transcription", session, provider, () =>
      provider.transcribe(audio, { language: "de" }),
    );
    return Response.json({ text });
  } catch (error) {
    if (error instanceof BudgetReached) return refuse(503);
    throw error;
  }
}
