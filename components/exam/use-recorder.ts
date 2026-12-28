"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MAX_SECONDS } from "@/lib/exam/schema";

const TYPES = ["audio/webm;codecs=opus", "audio/mp4", "audio/ogg;codecs=opus"];
/** Anything shorter is a slip of the finger, not an answer. */
const MIN_MS = 500;

/**
 * Records one answer at a time. The microphone is released as soon as the answer ends.
 * `onDone` gets null when there is nothing worth sending.
 */
export function useRecorder(onDone: (audio: Blob | null) => void) {
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const mounted = useRef(true);
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  });

  const stop = useCallback(() => {
    if (recorder.current?.state === "recording") recorder.current.stop();
  }, []);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      stop();
    };
  }, [stop]);

  const recording = secondsLeft !== null;
  useEffect(() => {
    if (!recording) return;
    const endsAt = Date.now() + MAX_SECONDS * 1000;
    const timer = setInterval(() => {
      const left = Math.ceil((endsAt - Date.now()) / 1000);
      setSecondsLeft(Math.max(left, 0));
      if (left <= 0) stop();
    }, 250);
    // A call or another app takes the microphone away on phones. Keep what was said until then.
    const hidden = () => document.hidden && stop();
    document.addEventListener("visibilitychange", hidden);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", hidden);
    };
  }, [recording, stop]);

  /** Rejects when there is no microphone or the visitor refuses it. */
  async function start() {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const release = () => stream.getTracks().forEach((track) => track.stop());
    // The visitor may have left while the browser was asking.
    if (!mounted.current) return release();
    try {
      const mimeType = TYPES.find((type) => MediaRecorder.isTypeSupported(type));
      const current = new MediaRecorder(stream, { mimeType, audioBitsPerSecond: 32_000 });
      const chunks: Blob[] = [];
      const startedAt = Date.now();
      current.ondataavailable = (event) => chunks.push(event.data);
      // Also runs after a recording error and when the phone takes the microphone away.
      current.onstop = () => {
        release();
        if (!mounted.current) return;
        setSecondsLeft(null);
        const audio = new Blob(chunks, { type: current.mimeType });
        done.current(audio.size > 0 && Date.now() - startedAt >= MIN_MS ? audio : null);
      };
      current.start();
      recorder.current = current;
      setSecondsLeft(MAX_SECONDS);
    } catch (error) {
      release();
      throw error;
    }
  }

  return { secondsLeft, start, stop };
}
