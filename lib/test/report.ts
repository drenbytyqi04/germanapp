import "server-only";
import type { ExerciseSource, Skill } from "@/content/bank/types";
import type { TestResult } from "./adaptive";
import { topics, type Topic } from "./questions";
import type { MarkedAnswer } from "./session";

export const SKILL_GROUPS = ["language", "vocabulary", "understanding"] as const;
export type SkillGroup = (typeof SKILL_GROUPS)[number];

/** Below this many answers a skill score is only a hint. */
export const MIN_ANSWERS_FOR_SCORE = 4;

const GROUP: Record<Skill, SkillGroup> = {
  grammar: "language",
  word_order: "language",
  vocabulary: "vocabulary",
  reading: "understanding",
  listening: "understanding",
};

export type PlanDay = { day: number } & (
  | { kind: "learn" | "practice"; topic: Topic; exercise: ExerciseSource }
  | { kind: "review" }
);

export type Report = {
  skills: { group: SkillGroup; correct: number; answered: number }[];
  mistakes: MarkedAnswer[];
  /** Topics with at least one mistake, weakest first. */
  weakTopics: Topic[];
  plan: PlanDay[];
};

export function buildReport(marked: MarkedAnswer[], result: TestResult): Report {
  const skills = SKILL_GROUPS.map((group) => {
    const answers = marked.filter(({ question }) => GROUP[question.skill] === group);
    return { group, correct: answers.filter((a) => a.correct).length, answered: answers.length };
  });

  const mistakes = marked.filter((a) => !a.correct);
  const count = (topic: Topic) => mistakes.filter((m) => m.question.topic === topic.key).length;
  // The sort is stable and topics run from A1 to B2, so equal counts keep the easier topic first.
  const weakTopics = topics.filter((t) => count(t) > 0).sort((a, b) => count(b) - count(a));

  return { skills, mistakes, weakTopics, plan: buildPlan(weakTopics, result) };
}

/** Two days for each of three topics, then a review day. Gaps are filled from the next course. */
function buildPlan(weakTopics: Topic[], result: TestResult): PlanDay[] {
  const nextLevel = result.recommendedCourse ?? "B2";
  const upcoming = topics.filter((t) => t.level === nextLevel && !weakTopics.includes(t));
  const days = [...weakTopics, ...upcoming].slice(0, 3).flatMap((topic, index): PlanDay[] => [
    { day: index * 2 + 1, kind: "learn", topic, exercise: topic.learn },
    { day: index * 2 + 2, kind: "practice", topic, exercise: topic.practice },
  ]);
  return [...days, { day: 7, kind: "review" }];
}
