import { demoTasks } from "./b1.ts";
import { CLOSING, FOLLOW_UPS } from "./sample-lines.ts";

/**
 * Recordings of the examiner's fixed lines, made by scripts/voice.py.
 * Delete the file and run it again after changing a line: a line without its own recording is read by the phone.
 */
export const examVoice: { text: string; file: string }[] = [
  ...demoTasks.map((task) => ({ text: task.opening, file: `/provimi/${task.key}.mp3` })),
  ...FOLLOW_UPS.map((text, index) => ({ text, file: `/provimi/follow-up-${index + 1}.mp3` })),
  { text: CLOSING, file: "/provimi/closing.mp3" },
];
