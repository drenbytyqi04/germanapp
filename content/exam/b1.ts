/**
 * The public demo: part 1 of the B1 oral exam, planning something together.
 * Goethe and ÖSD give this part about 2 to 3 minutes (checked December 2026 against the
 * Goethe "Durchführungsbestimmungen B1"). Our criteria and weights are for practice only.
 */
export const demoExam = {
  level: "B1",
  /** The exam ends after this many answers, which is about two minutes of talking. */
  studentTurns: 4,
  /** Demo exams one visitor may start in a day. TODO: the owner confirms this. */
  demosPerDay: 5,
  /** Percent. TODO: the teacher confirms these. */
  weights: { task: 25, interaction: 25, vocabulary: 25, grammar: 25 },
} as const;

export type ExamTask = {
  key: string;
  /** Shown to the student before and during the exam. */
  title: string;
  situation: string;
  points: string[];
  /** The examiner's first line. */
  opening: string;
};

/** Original tasks. Drafts until the teacher has approved them. */
export const demoTasks: ExamTask[] = [
  {
    key: "farewell",
    title: "Abschied im Deutschkurs",
    situation:
      "Eine Teilnehmerin aus Ihrem Deutschkurs zieht nach Hamburg. Sie möchten mit dem Kurs eine kleine Abschiedsfeier machen. Planen Sie die Feier gemeinsam.",
    points: ["Wann und wo feiern?", "Essen und Getränke?", "Welches Geschenk?", "Wer macht was?"],
    opening: "Guten Tag! Wir planen zusammen die Abschiedsfeier. Wann sollen wir feiern?",
  },
  {
    key: "neighbour",
    title: "Hilfe für einen Nachbarn",
    situation:
      "Ihr Nachbar hat sich das Bein gebrochen und kommt am Freitag aus dem Krankenhaus zurück. Er wohnt allein im dritten Stock. Planen Sie gemeinsam, wie Sie ihm helfen.",
    points: ["Vom Krankenhaus abholen?", "Einkaufen und kochen?", "Wer hilft an welchem Tag?", "Was macht ihm Freude?"],
    opening: "Guten Tag! Unser Nachbar kommt am Freitag nach Hause. Wie können wir ihm helfen?",
  },
  {
    key: "trip",
    title: "Ein Ausflug mit der Firma",
    situation:
      "Sie möchten mit Ihren Kolleginnen und Kollegen einen Tag außerhalb der Stadt verbringen. Eine Kollegin bringt ihre zwei kleinen Kinder mit. Planen Sie den Ausflug gemeinsam.",
    points: ["Wohin?", "Wie fahren?", "Was dort machen?", "Was bei Regen?"],
    opening: "Guten Tag! Wir planen heute den Ausflug mit der Firma. Wohin möchten Sie fahren?",
  },
  {
    key: "clothes",
    title: "Kleidertausch im Haus",
    situation:
      "In Ihrem Haus haben viele Leute Kleidung, die sie nicht mehr tragen. Sie möchten einen Nachmittag organisieren, an dem alle Kleidung tauschen können. Planen Sie ihn gemeinsam.",
    points: ["Tag und Uhrzeit?", "Welcher Raum?", "Wie die Nachbarn informieren?", "Was mit dem Rest machen?"],
    opening: "Guten Tag! Wir organisieren den Kleidertausch. Welcher Tag passt gut?",
  },
];
