import "server-only";
import { bank } from "@/content/bank";
import type { QuestionSource, Skill, TopicSource } from "@/content/bank/types";
import { BLOCK_SIZE, type Level } from "./adaptive";

export type Question = QuestionSource & { level: Level };
export type Topic = TopicSource & { level: Level };

/** What the browser may see. It never holds the correct answer or the listening script. */
export type PublicQuestion = { key: string; prompt: string } & (
  | { type: "options"; options: string[]; passage?: string; audio?: string }
  | { type: "text" }
  | { type: "order"; start: string; words: string[] }
);

const questions: Question[] = bank.flatMap(({ level, questions }) =>
  questions
    .filter((q) => q.type !== "listening" || q.audio)
    .map((q) => ({ ...q, level })),
);

export const topics: Topic[] = bank.flatMap(({ level, topics }) =>
  topics.map((topic) => ({ ...topic, level })),
);

export function questionByKey(key: string) {
  return questions.find((q) => q.key === key);
}

/** FNV-1a: a small stable hash, so one session always sees the same questions and option order. */
function hash(text: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193);
  // Extra mixing, because similar keys would otherwise sort alike.
  h = Math.imul(h ^ (h >>> 16), 0x45d9f3b);
  return (h ^ (h >>> 16)) >>> 0;
}

function shuffle<T>(items: T[], seed: string): T[] {
  return items
    .map((item, index) => ({ item, order: hash(`${seed}:${index}`) }))
    .sort((a, b) => a.order - b.order)
    .map(({ item }) => item);
}

/** One block of six covers language rules, vocabulary and understanding equally. */
const BLOCK_SKILLS: Skill[] = ["grammar", "vocabulary", "reading", "word_order", "vocabulary", "listening"];

export function pickQuestion(level: Level, used: ReadonlySet<string>, seed: string): Question {
  const pool = shuffle(
    questions.filter((q) => q.level === level && !used.has(q.key)),
    seed,
  );
  const skill = BLOCK_SKILLS[used.size % BLOCK_SIZE];
  const question =
    pool.find((q) => q.skill === skill) ??
    // When the recordings run out, reading takes the listening place.
    (skill === "listening" ? pool.find((q) => q.skill === "reading") : undefined) ??
    pool[0];
  if (!question) throw new Error(`No ${level} questions left`);
  return question;
}

function optionsOf(question: Extract<Question, { correct: string }>, seed: string) {
  return shuffle([question.correct, ...question.wrong], `${seed}:${question.key}`);
}

function wordsOf(question: Extract<Question, { type: "order" }>, seed: string) {
  const [start = "", ...rest] = question.accepted[0]!.split(" ");
  let words = shuffle(rest, `${seed}:${question.key}`);
  // Never hand out a sentence that is already solved.
  if (question.accepted.includes([start, ...words].join(" "))) words = words.toReversed();
  return { start, words };
}

export function toPublic(question: Question, seed: string): PublicQuestion {
  const { key } = question;
  switch (question.type) {
    case "choice":
      return { key, type: "options", prompt: question.prompt, options: optionsOf(question, seed) };
    case "reading":
      return { key, type: "options", prompt: question.prompt, options: optionsOf(question, seed), passage: question.passage };
    case "listening":
      return { key, type: "options", prompt: question.prompt, options: optionsOf(question, seed), audio: question.audio };
    case "cloze":
      return { key, type: "text", prompt: question.prompt };
    case "order":
      return { key, type: "order", prompt: "", ...wordsOf(question, seed) };
  }
}

/** Ignores case, punctuation and spacing, and accepts ae/oe/ue/ss for keyboards without umlauts. */
function normalise(text: string) {
  return text
    .normalize("NFC")
    .toLowerCase()
    .replaceAll("ä", "ae")
    .replaceAll("ö", "oe")
    .replaceAll("ü", "ue")
    .replaceAll("ß", "ss")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

export type Marked = {
  correct: boolean;
  /** The visitor's answer as readable text, or null for "I don't know". */
  given: string | null;
  solution: string;
};

/**
 * Marks a stored answer: an option index, typed text, or word indexes such as "2,0,1".
 * Null means "I don't know". An answer that cannot be read counts as "I don't know".
 */
export function mark(question: Question, answer: string | null, seed: string): Marked {
  if (question.type === "cloze" || question.type === "order") {
    const solution = question.accepted[0]!;
    let given = answer?.trim() || null;
    if (question.type === "order" && given) {
      const { start, words } = wordsOf(question, seed);
      const indexes = given.split(",").map(Number);
      const complete =
        indexes.length === words.length && words.every((_, index) => indexes.includes(index));
      given = complete ? [start, ...indexes.map((index) => words[index])].join(" ") : null;
    }
    const correct = given !== null && question.accepted.some((a) => normalise(a) === normalise(given));
    return { correct, given, solution };
  }

  const given = answer === null ? null : (optionsOf(question, seed)[Number(answer)] ?? null);
  return { correct: given === question.correct, given, solution: question.correct };
}
