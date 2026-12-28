import type { ExamTask } from "@/content/exam/b1";
import type { Turn } from "@/lib/exam/schema";

/** What one call used. Costs are millionths of a euro. */
export type Usage = { inputUnits: number; outputUnits: number; audioSeconds: number; costMicros: number };
export type Metered<T> = { value: T; usage: Usage };

/** Every AI provider sits behind these, so it can be changed without touching the exam. */
export type Provider = {
  provider: string;
  model: string;
  /** The most one call can cost. Set aside from the daily budget before the call. Zero only for samples. */
  maxCostMicros: number;
};

export interface SpeechToText extends Provider {
  transcribe(audio: Blob, opts: { language: "de" }): Promise<Metered<string>>;
}

export interface ExamModel extends Provider {
  /** The examiner's next line. `last` means the student has given the final answer. */
  nextTurn(input: { task: ExamTask; turns: Turn[]; last: boolean }): Promise<Metered<string>>;
  /** Raw model output. It is checked in lib/exam/evaluate.ts and never trusted as it is. */
  evaluate(input: { task: ExamTask; turns: Turn[] }): Promise<Metered<unknown>>;
}
