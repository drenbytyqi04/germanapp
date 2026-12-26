"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { submitAnswer } from "@/app/testi/actions";
import { Button } from "@/components/ui/button";
import type { PublicQuestion } from "@/lib/test/questions";
import { sq } from "@/messages/sq";
import { OptionCard } from "./option-card";

export function QuestionForm({ question, autoFocus }: { question: PublicQuestion; autoFocus: boolean }) {
  const [error, action, pending] = useActionState(submitAnswer, null);
  const heading = useRef<HTMLHeadingElement>(null);

  // Each question replaces the last one, so move screen readers and the scroll position to it.
  useEffect(() => {
    if (!autoFocus) return;
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [autoFocus]);

  return (
    <form action={action} className="flex flex-col gap-6">
      <h1 ref={heading} tabIndex={-1} className="text-xl outline-none">
        {instruction(question)}
      </h1>
      <input type="hidden" name="key" value={question.key} />
      {question.type === "options" && question.passage && (
        <p lang="de" className="rounded-lg bg-white p-5 whitespace-pre-line">
          {question.passage}
        </p>
      )}
      {question.type === "options" && question.audio && <audio controls src={question.audio} className="w-full" />}
      {question.prompt && (
        <p id="prompt" lang="de" className="font-heading text-2xl leading-snug font-bold">
          {question.prompt}
        </p>
      )}

      {question.type === "options" && (
        <div role="radiogroup" aria-labelledby="prompt" className="flex flex-col gap-3">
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
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            className="min-h-13 rounded-lg border-2 border-ink bg-white px-4 text-lg"
          />
          <span className="text-sm text-muted">{sq.question.umlauts}</span>
        </label>
      )}
      {question.type === "order" && <WordOrder start={question.start} words={question.words} />}

      <p role="alert" className="text-red empty:hidden">
        {error}
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="submit" disabled={pending} className="sm:min-w-40">
          {pending ? sq.question.saving : sq.question.next}
        </Button>
        <Button type="submit" variant="secondary" name="unknown" value="1" formNoValidate disabled={pending}>
          {sq.question.unknown}
        </Button>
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

const wordClass = "min-h-11 rounded-lg border-2 px-3 py-2 font-semibold";

/** Tap words to build the sentence; tap a placed word to take it out again. */
function WordOrder({ start, words }: { start: string; words: string[] }) {
  const [placed, setPlaced] = useState<number[]>([]);
  return (
    <div className="flex flex-col gap-6">
      <input type="hidden" name="answer" value={placed.length === words.length ? placed.join(",") : ""} />
      <div role="group" aria-label={sq.question.sentence} aria-live="polite" lang="de" className="flex min-h-28 flex-wrap content-start gap-2 rounded-lg bg-white p-4">
        <span className={`${wordClass} border-transparent`}>{start}</span>
        {placed.map((index) => (
          <button
            key={index}
            type="button"
            aria-label={sq.question.remove(words[index]!)}
            onClick={() => setPlaced(placed.filter((i) => i !== index))}
            className={`${wordClass} border-ink bg-sand`}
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
            className={`${wordClass} border-ink bg-white disabled:border-ink/25 disabled:text-transparent`}
          >
            {word}
          </button>
        ))}
      </div>
    </div>
  );
}
