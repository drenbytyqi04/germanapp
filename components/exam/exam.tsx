"use client";

import { useEffect, useRef, useState } from "react";
import { answerExaminer } from "@/app/(site)/provimi/actions";
import { OptionCard } from "@/components/test/option-card";
import { Button } from "@/components/ui/button";
import { demoExam, demoTasks, type ExamTask } from "@/content/exam/b1";
import type { ExamResult } from "@/lib/exam/evaluate";
import { MAX_TEXT_LENGTH, type Turn } from "@/lib/exam/schema";
import { sq } from "@/messages/sq";
import { ExamReport, type TopicHelp } from "./exam-report";
import { speak, stopSpeaking } from "./speak";
import { useRecorder } from "./use-recorder";

const t = sq.exam;

export function Exam({ topicHelp }: { topicHelp: TopicHelp }) {
  const [task, setTask] = useState<ExamTask | null>(null);
  const [report, setReport] = useState<{ turns: Turn[]; result: ExamResult } | null>(null);

  if (report) {
    return (
      <ExamReport
        {...report}
        topicHelp={topicHelp}
        onAgain={() => {
          setReport(null);
          setTask(null);
          window.scrollTo(0, 0);
        }}
      />
    );
  }
  if (task) return <Conversation task={task} onFinish={(turns, result) => setReport({ turns, result })} />;
  return <Intro onStart={setTask} />;
}

function Intro({ onStart }: { onStart: (task: ExamTask) => void }) {
  return (
    <form
      className="flex flex-col gap-8"
      onSubmit={(event) => {
        event.preventDefault();
        const key = new FormData(event.currentTarget).get("task");
        const task = demoTasks.find((item) => item.key === key);
        if (task) onStart(task);
      }}
    >
      <ol className="flex list-decimal flex-col gap-2 pl-5">
        {t.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <p className="rounded-lg border-2 border-dashed border-red px-4 py-3 text-red">{t.sampleNote}</p>
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-4 font-heading text-2xl font-bold">{t.chooseTask}</legend>
        {demoTasks.map((task) => (
          <OptionCard key={task.key} name="task" value={task.key} label={task.title} lang="de" />
        ))}
      </fieldset>
      <Button type="submit" className="self-start">
        {t.start}
      </Button>
    </form>
  );
}

type Phase = "speaking" | "ready" | "listening" | "transcribing" | "review" | "thinking" | "finished";

function Conversation({ task, onFinish }: { task: ExamTask; onFinish: (turns: Turn[], result: ExamResult) => void }) {
  const [turns, setTurns] = useState<Turn[]>([{ speaker: "examiner", text: task.opening }]);
  const [phase, setPhase] = useState<Phase>("speaking");
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const [repeated, setRepeated] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const result = useRef<ExamResult | null>(null);
  const end = useRef<HTMLDivElement>(null);
  const answers = turns.filter((turn) => turn.speaker === "student").length;
  const number = Math.min(answers + 1, demoExam.studentTurns);

  const recorder = useRecorder(async (audio) => {
    setPhase("transcribing");
    try {
      const response = await fetch(`/api/provimi/ze?nr=${number}`, {
        method: "POST",
        headers: { "Content-Type": audio.type },
        body: audio,
      });
      if (!response.ok) throw new Error(`Transcription failed: ${response.status}`);
      const { text } = (await response.json()) as { text: string };
      setDraft(text);
      setPhase("review");
    } catch {
      setError(t.errors.transcribe);
      setPhase("ready");
    }
  });

  // The start button sits below the tasks; begin with the chosen task in view.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // The newest line is always from the examiner when this runs: read it, then hand over.
  const lines = turns.length;
  const line = turns[lines - 1]!;
  useEffect(() => {
    if (line.speaker !== "examiner") return;
    let current = true;
    void speak(line.text).then(() => {
      if (current) setPhase(result.current ? "finished" : "ready");
    });
    return () => {
      current = false;
      stopSpeaking();
    };
  }, [line]);

  useEffect(() => {
    if (lines > 1 || phase === "review") end.current?.scrollIntoView({ block: "end" });
  }, [lines, phase]);

  async function record() {
    setError(null);
    try {
      await recorder.start();
      setPhase("listening");
    } catch {
      setTyping(true);
      setError(t.errors.microphone);
    }
  }

  async function send() {
    const text = draft.trim();
    if (!text) return setError(t.errors.empty);
    setError(null);
    const next: Turn[] = [...turns, { speaker: "student", text }];
    const before = phase;
    setPhase("thinking");
    try {
      const reply = await answerExaminer(task.key, next);
      result.current = reply.result;
      setDraft("");
      setRepeated(false);
      setPhase("speaking");
      setTurns([...next, { speaker: "examiner", text: reply.line }]);
    } catch {
      setError(t.errors.send);
      setPhase(before);
    }
  }

  const busy = { speaking: t.status.speaking, transcribing: t.status.transcribing, thinking: t.status.thinking };
  const status =
    phase === "listening" ? t.status.listening(recorder.secondsLeft ?? 0) : phase in busy ? busy[phase as keyof typeof busy] : "";

  return (
    <div className="flex flex-col gap-6">
      <details open className="rounded-lg bg-sand px-5">
        <summary className="min-h-11 cursor-pointer py-3 font-semibold">
          {t.task}: <span lang="de">{task.title}</span>
        </summary>
        <div lang="de" className="flex flex-col gap-3 pb-5">
          <p>{task.situation}</p>
          <ul className="list-disc pl-5">
            {task.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </details>

      <p className="text-muted">{t.progress(number, demoExam.studentTurns)}</p>
      <ol aria-live="polite" className="flex flex-col gap-3">
        {turns.map((turn, index) => (
          <TurnItem key={index} turn={turn} />
        ))}
      </ol>

      <div ref={end} className="flex scroll-mb-6 flex-col gap-4">
        <p role="status" className="flex items-center gap-2 font-semibold empty:hidden">
          {phase === "listening" && <span aria-hidden className="size-3 rounded-full bg-red motion-safe:animate-pulse" />}
          {status}
        </p>
        <p role="alert" className="text-red empty:hidden">
          {error}
        </p>

        {phase === "ready" && !typing && (
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button onClick={record}>{t.speak}</Button>
            <Button variant="secondary" onClick={() => setTyping(true)}>
              {t.typeInstead}
            </Button>
          </div>
        )}
        {phase === "listening" && <Button onClick={recorder.stop}>{t.stop}</Button>}
        {phase === "review" && (
          <>
            <div className="rounded-lg border-2 border-ink bg-white p-4">
              <p className="text-sm text-muted">{t.heard}</p>
              <p lang="de">{draft}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button onClick={send}>{t.send}</Button>
              {!repeated && (
                <Button
                  variant="secondary"
                  onClick={() => {
                    setRepeated(true);
                    void record();
                  }}
                >
                  {t.repeat}
                </Button>
              )}
            </div>
          </>
        )}
        {phase === "ready" && typing && (
          <form
            className="flex flex-col gap-3"
            onSubmit={(event) => {
              event.preventDefault();
              void send();
            }}
          >
            <label className="flex flex-col gap-2">
              {t.yourAnswer}
              <textarea
                lang="de"
                rows={4}
                maxLength={MAX_TEXT_LENGTH}
                spellCheck={false}
                autoCorrect="off"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                className="rounded-lg border-2 border-ink bg-white p-4"
              />
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button type="submit">{t.send}</Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setTyping(false);
                  setDraft("");
                  setError(null);
                }}
              >
                {t.speakInstead}
              </Button>
            </div>
          </form>
        )}
        {phase === "finished" && (
          <Button
            onClick={() => {
              onFinish(turns, result.current!);
              window.scrollTo(0, 0);
            }}
          >
            {t.seeResult}
          </Button>
        )}
      </div>
    </div>
  );
}

export function TurnItem({ turn }: { turn: Turn }) {
  const examiner = turn.speaker === "examiner";
  return (
    <li className={`max-w-[85%] rounded-lg p-4 ${examiner ? "bg-white" : "self-end border-2 border-ink"}`}>
      <p className="text-sm text-muted">{examiner ? t.examiner : t.you}</p>
      <p lang="de">{turn.text}</p>
    </li>
  );
}
