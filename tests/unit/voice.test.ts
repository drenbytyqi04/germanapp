import { existsSync, readdirSync } from "node:fs";
import { expect, it } from "vitest";
import { bank } from "@/content/bank";
import { examVoice } from "@/content/exam/voice";
import { recordingOf } from "@/lib/test/recording";

const listening = bank.flatMap(({ questions }) => questions.filter((question) => question.type === "listening"));

it.each(examVoice)("$file is recorded", ({ file }) => {
  expect(existsSync(`public${file}`)).toBe(true);
});

it.each(listening)("$key plays the recording of its current text", (question) => {
  expect(question.audio).toBe(recordingOf(question));
  expect(existsSync(`public${question.audio}`)).toBe(true);
});

it("keeps no recording of an old text", () => {
  expect(readdirSync("public/testi")).toHaveLength(listening.length);
});
