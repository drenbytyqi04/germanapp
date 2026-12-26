import type { LevelBank } from "./types.ts";
import { a1 } from "./a1.ts";
import { a2 } from "./a2.ts";
import { b1 } from "./b1.ts";
import { b2 } from "./b2.ts";

/**
 * False until the teacher has checked every question, explanation and exercise.
 * While it is false, the production site shows that the test is coming soon.
 */
export const BANK_APPROVED = false;

export const bank: LevelBank[] = [a1, a2, b1, b2];
