import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { QuestionForm } from "@/components/test/question-form";
import { testIsOpen } from "@/lib/stage";
import { BLOCK_SIZE, MAX_QUESTIONS } from "@/lib/test/adaptive";
import { toPublic } from "@/lib/test/questions";
import { currentQuestion, readSession } from "@/lib/test/session";
import { sq } from "@/messages/sq";

export const metadata: Metadata = { title: sq.test.title, robots: { index: false } };

export default async function QuestionPage() {
  const session = await readSession();
  if (!testIsOpen || !session) redirect("/testi");
  const question = currentQuestion(session);
  if (!question) redirect("/testi/rezultati");

  const number = session.answers.length + 1;
  return (
    <div className="mx-auto flex min-h-dvh max-w-2xl flex-col gap-8 px-5 pt-4">
      <header className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-4">
          <p className="font-semibold">{sq.question.progress(number, MAX_QUESTIONS)}</p>
          <Link href="/testi" className="inline-flex min-h-11 items-center underline underline-offset-4">
            {sq.question.leave}
          </Link>
        </div>
        <ProgressDots number={number} />
      </header>
      <main className="flex flex-1 flex-col">
        <QuestionForm key={question.key} question={toPublic(question, session.seed)} autoFocus={number > 1} />
      </main>
    </div>
  );
}

/** One dot per possible question, in blocks of six. The test may end after any block. */
function ProgressDots({ number }: { number: number }) {
  return (
    <div aria-hidden className="flex justify-between">
      {Array.from({ length: MAX_QUESTIONS / BLOCK_SIZE }, (_, block) => (
        <span key={block} className="flex gap-1">
          {Array.from({ length: BLOCK_SIZE }, (_, index) => {
            const dot = block * BLOCK_SIZE + index + 1;
            const colour = dot < number ? "bg-ink" : dot === number ? "bg-gold ring-2 ring-ink" : "bg-ink/20";
            return <span key={dot} className={`size-1.5 rounded-full sm:size-2.5 ${colour}`} />;
          })}
        </span>
      ))}
    </div>
  );
}
