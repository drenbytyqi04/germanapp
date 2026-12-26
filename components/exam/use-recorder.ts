"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MAX_SECONDS } from "@/lib/exam/schema";

const TYPES = ["audio/webm;codecs=opus", "audio/mp4", "audio/ogg;codecs=opus"];

/** Records one answer at a time. The microphone is released as soon as the answer ends. */
export function useRecorder(onDone: (audio: Blob) => void) {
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
    return () => clearInterval(timer);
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
      current.ondataavailable = (event) => chunks.push(event.data);
      current.onstop = () => {
        release();
        if (!mounted.current) return;
        setSecondsLeft(null);
        done.current(new Blob(chunks, { type: current.mimeType }));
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
