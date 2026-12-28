/** Prints every German line that needs a recording, for scripts/voice.py. */
import { bank } from "../content/bank/index.ts";
import { examVoice } from "../content/exam/voice.ts";
import { recordingOf } from "../lib/test/recording.ts";

/** Texts where the woman speaks first. In all others the man does. */
const WOMAN_FIRST = new Set(["b1-l4", "b2-l3"]);
/** Learners at a lower level hear a slower voice. */
const PACE = { A1: 1.25, A2: 1.2, B1: 1.1, B2: 1.05 };

const exam = examVoice.map(({ text, file }) => ({ file, pace: 1.2, parts: [{ voice: "man", text }] }));

const listening = bank.flatMap(({ level, questions }) =>
  questions.flatMap((question) => {
    if (question.type !== "listening") return [];
    // In a conversation every line starts with a dash and the speakers take turns.
    const parts = question.script.split("\n").map((line, index) => ({
      voice: WOMAN_FIRST.has(question.key) === (index % 2 === 0) ? "woman" : "man",
      text: line.replace(/^– /, ""),
    }));
    return [{ file: recordingOf(question), pace: PACE[level], parts }];
  }),
);

console.log(JSON.stringify([...exam, ...listening]));
