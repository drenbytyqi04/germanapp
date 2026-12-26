import { z } from "zod";

export const CRITERIA = ["task", "interaction", "vocabulary", "grammar"] as const;
export type Criterion = (typeof CRITERIA)[number];

export const MAX_SECONDS = 90;
export const MAX_TEXT_LENGTH = 1500;
export const MIN_WORDS = 40;

export const turnSchema = z.object({
  speaker: z.enum(["examiner", "student"]),
  text: z.string().trim().min(1).max(MAX_TEXT_LENGTH),
});
export type Turn = z.infer<typeof turnSchema>;

const criterionSchema = z.object({
  score: z.int().min(0).max(5),
  reason_sq: z.string().trim().min(1).max(600),
});

/** What the model must return. It never sends a percentage: the server works that out. */
export const evaluationSchema = z.object({
  criteria: z.object({
    task: criterionSchema,
    interaction: criterionSchema,
    vocabulary: criterionSchema,
    grammar: criterionSchema,
  }),
  mistakes: z
    .array(
      z.object({
        said: z.string().trim().min(1),
        correct: z.string().trim().min(1),
        explanation_sq: z.string().trim().min(1),
        topic: z.string(),
      }),
    )
    .max(20),
  strengths_sq: z.array(z.string().trim().min(1)).max(5),
  next_steps_sq: z.array(z.string().trim().min(1)).max(5),
});
export type ExamEvaluation = z.infer<typeof evaluationSchema>;
