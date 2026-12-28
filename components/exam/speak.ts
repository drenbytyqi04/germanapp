import { examVoice } from "@/content/exam/voice";

const recordings = new Map(examVoice.map(({ text, file }) => [text, file]));
/** A moment of silence, to play inside a tap. */
const SILENCE = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=";

let player: HTMLAudioElement | null = null;
let stop: (() => void) | null = null;

/** Safari only. Without it an iPhone plays quietly after recording, and not at all when it is set to silent. */
export function prepareSound(purpose: "playback" | "play-and-record") {
  const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession;
  if (session) session.type = purpose;
}

/** Phones play sound only after a tap. Call this in the tap itself, before waiting for the server. */
export function allowSpeaking() {
  player ??= new Audio();
  player.src = SILENCE;
  player.play().catch(() => undefined);
  if (!window.speechSynthesis) return;
  const silence = new SpeechSynthesisUtterance(" ");
  silence.volume = 0;
  window.speechSynthesis.speak(silence);
}

/** Plays the examiner's line and resolves when it ends. The phone's own voice steps in for a line without a recording. */
export async function speak(text: string): Promise<void> {
  stopSpeaking();
  let stopped = false;
  const file = recordings.get(text);
  if (file) {
    prepareSound("playback");
    const played = await new Promise<boolean>((resolve) => {
      const audio = (player ??= new Audio());
      // Never leaves the visitor waiting when the connection hangs.
      const late = setTimeout(() => resolve(false), 5000 + text.length * 120);
      const finish = (ok: boolean) => {
        clearTimeout(late);
        resolve(ok);
      };
      stop = () => {
        stopped = true;
        audio.pause();
        finish(true);
      };
      audio.onended = () => finish(true);
      audio.onerror = () => finish(false);
      audio.src = file;
      audio.play().catch(() => finish(false));
    });
    player?.pause();
    if (played || stopped) return;
  }
  await speakWithPhone(text);
}

function speakWithPhone(text: string): Promise<void> {
  return new Promise((resolve) => {
    const voice = window.speechSynthesis?.getVoices().find((v) => v.lang.toLowerCase().startsWith("de"));
    if (!voice) return resolve();
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = 0.95;
    utterance.onend = utterance.onerror = () => resolve();
    // Some browsers stay silent without saying so, or never report the end.
    const silent = setTimeout(resolve, 2000);
    utterance.onstart = () => clearTimeout(silent);
    setTimeout(resolve, 3000 + text.length * 120);
    window.speechSynthesis.speak(utterance);
  });
}

export function stopSpeaking() {
  stop?.();
  stop = null;
  window.speechSynthesis?.cancel();
}
