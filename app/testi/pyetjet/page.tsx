import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { QuestionForm } from "@/components/test/question-form";
import { testIsOpen } from "@/lib/stage";
import { MAX_QUESTIONS } from "@/lib/test/adaptive";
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
    <div className="mx-auto flex min-h-dvh max-w-2xl flex-col gap-8 px-5 py-4">
      <header className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-4">
          <p className="text-muted">{sq.question.progress(number, MAX_QUESTIONS)}</p>
          <Link href="/testi" className="inline-flex min-h-11 items-center text-red underline underline-offset-4">
            {sq.question.leave}
          </Link>
        </div>
        <div aria-hidden className="h-1.5 rounded-full bg-ink/15">
          <div className="h-full rounded-full bg-ink" style={{ width: `${(number / MAX_QUESTIONS) * 100}%` }} />
        </div>
      </header>
      <main>
        <QuestionForm key={question.key} question={toPublic(question, session.seed)} autoFocus={number > 1} />
      </main>
    </div>
  );
}
