import type { Level } from "../../lib/test/adaptive.ts";

export type Skill = "grammar" | "word_order" | "vocabulary" | "reading" | "listening";

type Base = { key: string; topic: string; skill: Skill; explanation: string };

export type QuestionSource = Base &
  (
    | { type: "choice"; prompt: string; correct: string; wrong: string[] }
    | { type: "cloze"; prompt: string; accepted: string[] }
    /** Every correct order, without punctuation. The first word is given to the student. */
    | { type: "order"; accepted: string[] }
    | { type: "reading"; passage: string; prompt: string; correct: string; wrong: string[] }
    /**
     * The script is recorded by scripts/voice.py; the browser gets it only with the result.
     * The question is used only once `audio` holds the path that lib/test/recording.ts gives.
     */
    | { type: "listening"; script: string; audio?: string; prompt: string; correct: string; wrong: string[] }
  );

export type ExerciseSource = { text: string; tasks: [prompt: string, answer: string][] };

export type TopicSource = {
  key: string;
  title: string;
  skill: Skill;
  /** Help written for Albanian speakers (signature feature 14). */
  help: string;
  learn: ExerciseSource;
  practice: ExerciseSource;
};

export type LevelBank = { level: Level; topics: TopicSource[]; questions: QuestionSource[] };
