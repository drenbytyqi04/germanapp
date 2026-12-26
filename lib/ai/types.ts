import type { ExamTask } from "@/content/exam/b1";
import type { Turn } from "@/lib/exam/schema";

/** Every AI provider sits behind these, so it can be changed without touching the exam. */
export interface SpeechToText {
  transcribe(audio: Blob, opts: { language: "de" }): Promise<{ text: string; seconds: number }>;
}

export interface ExamModel {
  /** The examiner's next line. `last` means the student has given the final answer. */
  nextTurn(input: { task: ExamTask; turns: Turn[]; last: boolean }): Promise<string>;
  /** Raw model output. It is checked in lib/exam/evaluate.ts and never trusted as it is. */
  evaluate(input: { task: ExamTask; turns: Turn[] }): Promise<unknown>;
}
