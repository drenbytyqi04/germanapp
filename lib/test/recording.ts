import { createHash } from "node:crypto";

/**
 * Where the recording of a listening text belongs. The name holds a hash of the script,
 * so an edited text can never be played with its old recording.
 */
export function recordingOf({ key, script }: { key: string; script: string }) {
  return `/testi/${key}-${createHash("sha256").update(script).digest("hex").slice(0, 8)}.mp3`;
}
