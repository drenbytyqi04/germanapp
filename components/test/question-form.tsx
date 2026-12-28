"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { submitAnswer } from "@/app/testi/actions";
import { splitGap } from "@/components/correction";
import { Button } from "@/components/ui/button";
import type { PublicQuestion } from "@/lib/test/questions";
import { sq } from "@/messages/sq";
import { OptionCard } from "./option-card";

export function QuestionForm({ question, autoFocus }: { question: PublicQuestion; autoFocus: boolean }) {
  const [error, action, pending] = useActionState(submitAnswer, null);
  // What fills the gap on screen, so the sentence can be read as a whole before sending.
  const [filled, setFilled] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);

  // Each question replaces the last one, so move screen readers and the scroll position to it.
  useEffect(() => {
    if (!autoFocus) return;
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [autoFocus]);

  return (
    <form action={action} className="flex flex-1 flex-col gap-6">
      <h1 ref={heading} tabIndex={-1} className="text-lg font-semibold! tracking-normal! outline-none">
        {instruction(question)}
      </h1>
      <input type="hidden" name="key" value={question.key} />
      {question.type === "options" && question.passage && (
        <p lang="de" className="rounded-3xl bg-white p-6 text-lg whitespace-pre-line">
          {question.passage}
        </p>
      )}
      {question.type === "options" && question.audio && <audio key={question.key} controls src={question.audio} aria-label={sq.question.play} className="w-full" />}
      {question.prompt && (
        <p id="prompt" lang="de" className="font-heading text-3xl leading-snug font-bold sm:text-4xl">
          <Prompt text={question.prompt} filled={filled} />
        </p>
      )}

      {question.type === "options" && (
        <div
          role="radiogroup"
          aria-labelledby="prompt"
          className="flex flex-col gap-3"
          onChange={(event) => {
            const { value } = event.target as HTMLElement as HTMLInputElement;
            setFilled(question.options[Number(value)] ?? "");
          }}
        >
          {question.options.map((option, index) => (
            <OptionCard key={option} name="answer" value={String(index)} label={option} lang="de" />
          ))}
        </div>
      )}
      {question.type === "text" && (
        <label className="flex flex-col gap-2">
          {sq.question.yourWord}
          <input
            name="answer"
            lang="de"
            required
            maxLength={40}
            onChange={(event) => setFilled(event.target.value)}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            className="min-h-15 rounded-2xl border-2 border-ink bg-white px-5 text-xl"
          />
          <span className="text-sm text-muted">{sq.question.umlauts}</span>
        </label>
      )}
      {question.type === "order" && <WordOrder start={question.start} words={question.words} />}

      {/* Stays within reach of the thumb, also under a long reading text. */}
      <div className="sticky bottom-0 -mx-5 mt-auto flex flex-col gap-3 bg-cream px-5 pt-3 pb-5">
        <p role="alert" className="font-semibold text-red empty:hidden">
          {error}
        </p>
        <div className="grid grid-cols-[1fr_1.4fr] gap-3">
          <Button type="submit" variant="secondary" name="unknown" value="1" formNoValidate disabled={pending}>
            {sq.question.unknown}
          </Button>
          <Button type="submit" disabled={pending}>
            {pending ? sq.question.saving : sq.question.next}
          </Button>
        </div>
      </div>
    </form>
  );
}

function instruction(question: PublicQuestion) {
  if (question.type === "text") return sq.question.text;
  if (question.type === "order") return sq.question.order(question.start);
  if (question.passage) return sq.question.reading;
  if (question.audio) return sq.question.listening;
  return sq.question.options;
}

/** The sentence with a visible gap. The chosen word appears in it. */
function Prompt({ text, filled }: { text: string; filled: string }) {
  const gap = splitGap(text);
  if (!gap) return text;
  return (
    <>
      {gap[0]}
      <span className="inline-block min-w-16 border-b-4 border-ink text-center leading-none">
        {filled || (
          <span lang="sq" className="sr-only">
            {sq.question.gap}
          </span>
        )}
      </span>
      {gap[1]}
    </>
  );
}

const wordClass = "min-h-12 rounded-xl border-2 px-4 py-2 text-lg font-semibold";

/** Tap words to build the sentence; tap a placed word to take it out again. */
function WordOrder({ start, words }: { start: string; words: string[] }) {
  const [placed, setPlaced] = useState<number[]>([]);
  return (
    <div className="flex flex-col gap-6">
      <input type="hidden" name="answer" value={placed.length === words.length ? placed.join(",") : ""} />
      <div role="group" aria-label={sq.question.sentence} aria-live="polite" lang="de" className="flex min-h-36 flex-wrap content-start gap-2 rounded-3xl bg-white p-4">
        <span className={`${wordClass} border-transparent px-2!`}>{start}</span>
        {placed.map((index) => (
          <button
            key={index}
            type="button"
            aria-label={sq.question.remove(words[index]!)}
            onClick={() => setPlaced(placed.filter((i) => i !== index))}
            className={`${wordClass} border-ink bg-gold`}
          >
            {words[index]}
          </button>
        ))}
      </div>
      <div role="group" aria-label={sq.question.words} lang="de" className="flex flex-wrap gap-2">
        {words.map((word, index) => (
          <button
            key={index}
            type="button"
            disabled={placed.includes(index)}
            onClick={() => setPlaced([...placed, index])}
            className={`${wordClass} border-ink bg-white disabled:border-dashed disabled:border-ink/30 disabled:bg-transparent disabled:text-transparent`}
          >
            {word}
          </button>
        ))}
      </div>
    </div>
  );
}
