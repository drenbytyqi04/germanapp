import { existsSync } from "node:fs";
import { expect, it } from "vitest";
import { examVoice } from "@/content/exam/voice";

it.each(examVoice)("$file is recorded", ({ file }) => {
  expect(existsSync(`public${file}`)).toBe(true);
});
