import { z } from "zod";
import { demoExam } from "@/content/exam/b1";
import { sampleSpeechToText } from "@/lib/exam/sample";
import { examIsOpen } from "@/lib/stage";

/** Vercel refuses request bodies above 4.5 MB; 90 seconds of speech stays far below this. */
const MAX_BYTES = 4_000_000;
/** Safari records mp4, Chrome and Firefox record webm or ogg. */
const AUDIO_TYPES = ["audio/mp4", "audio/webm", "audio/ogg"];

const answerNumber = z.coerce.number().int().min(1).max(demoExam.studentTurns);

/** Turns one recording into text. The audio stays in memory and is never stored. */
export async function POST(request: Request) {
  if (!examIsOpen) return new Response(null, { status: 404 });

  const number = answerNumber.safeParse(new URL(request.url).searchParams.get("nr"));
  if (!number.success) return new Response(null, { status: 400 });

  const type = request.headers.get("content-type")?.split(";")[0]?.trim() ?? "";
  if (!AUDIO_TYPES.includes(type)) return new Response(null, { status: 415 });
  if (Number(request.headers.get("content-length")) > MAX_BYTES) return new Response(null, { status: 413 });

  const audio = await request.blob();
  if (audio.size === 0) return new Response(null, { status: 400 });
  if (audio.size > MAX_BYTES) return new Response(null, { status: 413 });

  const { text } = await sampleSpeechToText(number.data).transcribe(audio, { language: "de" });
  return Response.json({ text });
}
