import type { ExamModel, Metered, Provider, SpeechToText } from "@/lib/ai/types";
import type { ExamEvaluation } from "./schema";

/**
 * Stand-ins until the AI providers are chosen. They let the whole exam be tried on real
 * phones without sending anything to anyone. They do not listen and do not judge.
 */
const SAMPLE: Provider = { provider: "sample", model: "sample", maxCostMicros: 0 };
const free = <T>(value: T): Metered<T> => ({
  value,
  usage: { inputUnits: 0, outputUnits: 0, audioSeconds: 0, costMicros: 0 },
});

const ANSWERS = [
  "Ich denke, dass wir können am Samstag treffen. Am Freitag ich habe keine Zeit, weil ich muss arbeiten.",
  "Vielleicht um drei Uhr. Wir können mit dem Bus fahren, das ist billiger als das Auto.",
  "Ich kann Kaffee mitbringen und meine Schwester helft uns gern.",
  "Ja, das finde ich gut. Ich bin einverstanden und ich rufe heute Abend alle an.",
];

export function sampleSpeechToText(answerNumber: number): SpeechToText {
  return {
    ...SAMPLE,
    async transcribe() {
      return free(ANSWERS[(answerNumber - 1) % ANSWERS.length]!);
    },
  };
}

const FOLLOW_UPS = [
  "Das ist eine gute Idee. Um wie viel Uhr passt es Ihnen am besten?",
  "Einverstanden. Was brauchen wir noch, und wer bringt es mit?",
  "Gut. Und was machen wir, wenn jemand nicht kommen kann?",
];

const EVALUATION: ExamEvaluation = {
  criteria: {
    task: { score: 4, reason_sq: "Shembull: fole për kohën, vendin dhe ndarjen e punëve." },
    interaction: { score: 3, reason_sq: "Shembull: u përgjigje mirë, por nuk i bëre pyetje partnerit." },
    vocabulary: { score: 3, reason_sq: "Shembull: fjalët mjaftuan për temën, por u përsëritën." },
    grammar: { score: 2, reason_sq: "Shembull: folja nuk ishte gjithmonë në vendin e duhur." },
  },
  mistakes: [
    {
      said: "dass wir können am Samstag treffen",
      correct: "dass wir uns am Samstag treffen können",
      explanation_sq: "Pas „dass“ folja e zgjedhuar shkon në fund. „Takohemi“ është „sich treffen“, prandaj duhet edhe „uns“.",
      topic: "a2_word_order",
    },
    {
      said: "Am Freitag ich habe",
      correct: "Am Freitag habe ich",
      explanation_sq: "Fjalia fillon me kohën, prandaj folja vjen menjëherë pas saj dhe „ich“ kalon pas foljes.",
      topic: "a1_word_order",
    },
    {
      said: "weil ich muss arbeiten",
      correct: "weil ich arbeiten muss",
      explanation_sq: "Pas „weil“ folja modale „muss“ shkon krejt në fund, pas paskajores.",
      topic: "a2_word_order",
    },
    {
      said: "meine Schwester helft",
      correct: "meine Schwester hilft",
      explanation_sq: "„Helfen“ e ndryshon zanoren: ich helfe, du hilfst, sie hilft.",
      topic: "a1_verbs",
    },
  ],
  strengths_sq: ["Shembull: dhe propozime konkrete dhe tregove kur je dakord."],
  next_steps_sq: ["Shembull: ushtro fjali me „weil“ dhe „dass“.", "Shembull: bëj të paktën dy pyetje gjatë planifikimit."],
};

export const sampleExamModel: ExamModel = {
  ...SAMPLE,
  async nextTurn({ turns, last }) {
    if (last) return free("Sehr gut, dann haben wir alles geplant. Vielen Dank für das Gespräch!");
    const answers = turns.filter((turn) => turn.speaker === "student").length;
    return free(FOLLOW_UPS[(answers - 1) % FOLLOW_UPS.length]!);
  },
  async evaluate() {
    return free(EVALUATION);
  },
};
