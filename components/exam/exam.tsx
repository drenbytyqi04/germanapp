"use client";

import { useEffect, useRef, useState } from "react";
import { answerExaminer, startExam } from "@/app/(site)/provimi/actions";
import { AnswerDots, WaitingDots } from "@/components/brand";
import { Chevron } from "@/components/faq";
import { PageIntro } from "@/components/page-intro";
import { OptionCard } from "@/components/test/option-card";
import { DraftNote } from "@/components/todo";
import { Button } from "@/components/ui/button";
import { demoExam, demoTasks, type ExamTask } from "@/content/exam/b1";
import type { ExamResult } from "@/lib/exam/evaluate";
import { MAX_TEXT_LENGTH, type Turn } from "@/lib/exam/schema";
import { sq } from "@/messages/sq";
import { ExamReport, type TopicHelp } from "./exam-report";
import { allowSpeaking, prepareSound, speak, stopSpeaking } from "./speak";
import { useRecorder } from "./use-recorder";

const t = sq.exam;

export function Exam({ topicHelp }: { topicHelp: TopicHelp }) {
  const [exam, setExam] = useState<{ task: ExamTask; ticket: string } | null>(null);
  const [report, setReport] = useState<{ turns: Turn[]; result: ExamResult } | null>(null);

  if (report) {
    return (
      <ExamReport
        {...report}
        topicHelp={topicHelp}
        onAgain={() => {
          setReport(null);
          setExam(null);
          window.scrollTo(0, 0);
        }}
      />
    );
  }
  if (exam) {
    return (
      <div className="mx-auto w-full max-w-2xl px-5 pt-6">
        <Conversation {...exam} onFinish={(turns, result) => setReport({ turns, result })} />
      </div>
    );
  }
  return (
    <>
      <PageIntro title={t.title}>
        <p>{t.lead}</p>
      </PageIntro>
      <div className="page py-14 lg:py-20">
        <Intro onStart={setExam} />
      </div>
    </>
  );
}

function Intro({ onStart }: { onStart: (exam: { task: ExamTask; ticket: string }) => void }) {
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  return (
    <form
      className="flex flex-col gap-12"
      onSubmit={async (event) => {
        event.preventDefault();
        if (starting) return;
        const key = new FormData(event.currentTarget).get("task");
        const task = demoTasks.find((item) => item.key === key);
        if (!task) return;
        allowSpeaking();
        setStarting(true);
        setError(null);
        try {
          const ticket = await startExam();
          if (ticket) return onStart({ task, ticket });
          setError(t.errors.dailyLimit(demoExam.demosPerDay));
        } catch {
          setError(t.errors.start);
        }
        setStarting(false);
      }}
    >
      <DraftNote>{t.sampleNote}</DraftNote>
      <fieldset className="flex flex-col gap-3">
        <legend className="display mb-6 text-4xl">{t.chooseTask}</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {demoTasks.map((task) => (
            <OptionCard key={task.key} name="task" value={task.key} label={task.title} lang="de" />
          ))}
        </div>
      </fieldset>
      <section className="flex flex-col gap-6">
        <h2 className="display text-4xl">{t.howTitle}</h2>
        <ol className="grid gap-6 text-lg sm:grid-cols-2">
          {t.steps.map((step, index) => (
            <li key={step} className="flex gap-4">
              <span aria-hidden className="display w-8 shrink-0 text-5xl text-red">
                {index + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </section>
      <div className="flex flex-col items-start gap-4">
        <Button type="submit">{starting ? t.starting : t.start}</Button>
        <p role="alert" className="font-semibold text-red empty:hidden">
          {error}
        </p>
      </div>
    </form>
  );
}

type Phase = "speaking" | "ready" | "asking" | "listening" | "transcribing" | "review" | "thinking" | "finished";

function Conversation({
  task,
  ticket,
  onFinish,
}: {
  task: ExamTask;
  ticket: string;
  onFinish: (turns: Turn[], result: ExamResult) => void;
}) {
  const [turns, setTurns] = useState<Turn[]>([{ speaker: "examiner", text: task.opening }]);
  const [phase, setPhase] = useState<Phase>("speaking");
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const [repeated, setRepeated] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const result = useRef<ExamResult | null>(null);
  const end = useRef<HTMLDivElement>(null);
  const controls = useRef<HTMLDivElement>(null);
  const answers = turns.filter((turn) => turn.speaker === "student").length;
  const number = Math.min(answers + 1, demoExam.studentTurns);

  const recorder = useRecorder(async (audio) => {
    if (!audio) {
      setError(t.errors.tooShort);
      return setPhase("ready");
    }
    setPhase("transcribing");
    try {
      const response = await fetch(`/api/provimi/ze?nr=${number}`, {
        method: "POST",
        headers: { "Content-Type": audio.type, "X-Exam-Ticket": ticket },
        body: audio,
        signal: AbortSignal.timeout(30_000),
      });
      const refused = { 401: t.errors.expired, 429: t.errors.expired, 503: t.errors.budget }[response.status];
      if (refused) {
        setError(refused);
        return setPhase("ready");
      }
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

  // Keep the last message above the controls, which cover the bottom of the screen.
  useEffect(() => {
    if (!end.current || !controls.current) return;
    if (lines === 1 && !typing && (phase === "speaking" || phase === "ready")) return;
    end.current.style.scrollMarginBottom = `${controls.current.offsetHeight + 16}px`;
    end.current.scrollIntoView({ block: "end" });
  }, [lines, phase, typing]);

  async function record() {
    setError(null);
    setPhase("asking");
    try {
      prepareSound("play-and-record");
      await recorder.start();
      setPhase("listening");
    } catch {
      setPhase("ready");
      setTyping(true);
      setError(t.errors.microphone);
    }
  }

  async function listenAgain() {
    setPhase("speaking");
    await speak(line.text);
    setPhase("ready");
  }

  async function send() {
    const text = draft.trim();
    if (!text) return setError(t.errors.empty);
    setError(null);
    const next: Turn[] = [...turns, { speaker: "student", text }];
    const before = phase;
    setPhase("thinking");
    try {
      const reply = await answerExaminer(ticket, task.key, next);
      if (reply.status !== "ok") {
        setError(t.errors[reply.status]);
        return setPhase(before);
      }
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

  const busy = { asking: t.status.asking, speaking: t.status.speaking, transcribing: t.status.transcribing, thinking: t.status.thinking };
  const status =
    phase === "listening" ? t.status.listening(recorder.secondsLeft ?? 0) : phase in busy ? busy[phase as keyof typeof busy] : "";

  return (
    <div className="flex flex-col gap-6">
      <h1 className="sr-only">{t.title}</h1>
      <details open className="group rounded-3xl bg-sand">
        <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-3 rounded-3xl px-6 py-4 text-lg font-semibold">
          <span>
            {t.task}: <span lang="de">{task.title}</span>
          </span>
          <Chevron />
        </summary>
        <div lang="de" className="flex flex-col gap-3 px-6 pb-6">
          <p>{task.situation}</p>
          <ul className="list-disc pl-5">
            {task.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </details>

      <div className="flex flex-wrap items-center gap-3">
        <AnswerDots correct={answers} answered={demoExam.studentTurns} />
        <p className="font-semibold">{t.progress(number, demoExam.studentTurns)}</p>
      </div>
      <ol aria-live="polite" className="flex flex-col gap-3">
        {turns.map((turn, index) => (
          <TurnItem key={index} turn={turn} />
        ))}
      </ol>
      <div ref={end} />

      {/* The controls stay at the bottom of the screen while the conversation scrolls. */}
      <div
        ref={controls}
        className={`on-dark sticky bottom-0 -mx-5 flex flex-col gap-4 rounded-t-3xl p-6 text-cream transition-colors ${phase === "listening" ? "bg-red" : "bg-ink"}`}
      >
        <p role="status" className="flex items-center gap-3 text-lg font-semibold empty:hidden">
          {status && <WaitingDots />}
          {status}
        </p>
        <p role="alert" className="font-semibold empty:hidden">
          {error}
        </p>

        {phase === "ready" && (
          <button
            type="button"
            onClick={listenAgain}
            className="min-h-11 self-start font-semibold underline underline-offset-4"
          >
            {t.listenAgain}
          </button>
        )}
        {phase === "ready" && !typing && (
          <div className="flex flex-col gap-3">
            <Button onClick={record} className="min-h-16 gap-3 text-xl">
              <Microphone />
              {t.speak}
            </Button>
            <Button variant="light" onClick={() => setTyping(true)}>
              {t.typeInstead}
            </Button>
          </div>
        )}
        {phase === "listening" && (
          <Button onClick={recorder.stop} className="min-h-16 text-xl">
            {t.stop}
          </Button>
        )}
        {phase === "review" && (
          <>
            <div className="rounded-2xl bg-white p-4 text-ink">
              <p className="text-sm text-muted">{t.heard}</p>
              <p lang="de">{draft}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button onClick={send}>{t.send}</Button>
              {!repeated && (
                <Button
                  variant="light"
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
                className="rounded-2xl bg-white p-4 text-lg text-ink"
              />
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button type="submit">{t.send}</Button>
              <Button
                variant="light"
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

function Microphone() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-6" fill="none" stroke="currentColor" strokeWidth="2.5">
      <rect x="8.5" y="2" width="7" height="12" rx="3.5" fill="currentColor" stroke="none" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v4" />
    </svg>
  );
}

export function TurnItem({ turn }: { turn: Turn }) {
  const examiner = turn.speaker === "examiner";
  return (
    <li
      className={`max-w-[88%] rounded-3xl px-5 py-4 ${examiner ? "rounded-bl-md bg-white" : "self-end rounded-br-md bg-gold"}`}
    >
      <p className="text-sm">{examiner ? t.examiner : t.you}</p>
      <p lang="de" className="text-lg">
        {turn.text}
      </p>
    </li>
  );
}
