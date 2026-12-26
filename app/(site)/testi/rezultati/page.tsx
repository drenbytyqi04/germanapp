import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ShareButton } from "@/components/test/share-button";
import { Todo } from "@/components/todo";
import { ButtonLink } from "@/components/ui/button";
import { school } from "@/content/school";
import { isLive, testIsOpen } from "@/lib/stage";
import { buildReport, MIN_ANSWERS_FOR_SCORE, type PlanDay } from "@/lib/test/report";
import { readSession, replay, type MarkedAnswer } from "@/lib/test/session";
import { whatsappLink } from "@/lib/whatsapp";
import { sq } from "@/messages/sq";

export const metadata: Metadata = { title: sq.result.title, robots: { index: false } };

export default async function ResultPage() {
  const session = await readSession();
  if (!testIsOpen || !session) redirect("/testi");
  const { marked, progress } = replay(session);
  if (!progress.done) redirect("/testi/pyetjet");

  const { result } = progress;
  const course = result.recommendedCourse;
  const report = buildReport(marked, result);
  const t = sq.result;

  return (
    <div className="page flex max-w-3xl flex-col gap-16">
      <section className="flex flex-col items-start gap-5 pt-8 sm:pt-12">
        <p className="text-muted">{t.title}</p>
        <h1 className="text-4xl leading-tight sm:text-5xl">{course ? t.course(course) : t.beyond}</h1>
        <p className="text-lg">{course ? sq.levels[course].meaning : t.beyondText}</p>
        <p>{result.completedLevel ? t.completed(result.completedLevel) : t.completedNone}</p>
        <p className="text-muted">
          {t.confidence[result.confidence](result.answered)} {t.official}
        </p>
        <div className="flex flex-wrap items-start gap-3">
          {course && <ButtonLink href={`/kurset/${course.toLowerCase()}`}>{t.courseLink(course)}</ButtonLink>}
          <ShareButton level={course ?? "B2+"} />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-3xl">{t.skills}</h2>
        <dl className="border-t border-ink/20">
          {report.skills.map(({ group, correct, answered }) => (
            <div key={group} className="flex flex-wrap justify-between gap-x-4 border-b border-ink/20 py-3">
              <dt>{t.skillGroups[group]}</dt>
              <dd className="font-semibold">
                {t.score(correct, answered)}
                {answered < MIN_ANSWERS_FOR_SCORE && (
                  <span className="font-normal text-muted">, {t.fewAnswers}</span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-3xl">{report.mistakes.length ? t.mistakes(report.mistakes.length) : t.noMistakes}</h2>
        {report.weakTopics.map((topic) => (
          <div key={topic.key} className="flex flex-col gap-4">
            <h3 className="text-xl">{topic.title}</h3>
            {report.mistakes
              .filter((mistake) => mistake.question.topic === topic.key)
              .map((mistake) => (
                <Mistake key={mistake.question.key} mistake={mistake} />
              ))}
            <details className="rounded-lg bg-sand px-5">
              <summary className="min-h-11 cursor-pointer py-3 font-semibold">{t.help}</summary>
              <p className="pb-5">{topic.help}</p>
            </details>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-3xl">{t.plan}</h2>
        <p>{report.mistakes.length ? t.planLead : t.planLeadNoMistakes}</p>
        <ol className="border-t-2 border-ink">
          {report.plan.map((day) => (
            <PlanItem key={day.day} day={day} hasMistakes={report.mistakes.length > 0} />
          ))}
        </ol>
      </section>

      <section className="flex flex-col items-start gap-4">
        {(school.contact || !isLive) && <h2 className="text-3xl">{t.register}</h2>}
        {school.contact ? (
          <>
            <p className="max-w-prose">{t.registerText}</p>
            <ButtonLink
              href={whatsappLink(school.contact.whatsapp, t.registerMessage(course, sq.test.goals[session.goal]))}
            >
              {t.registerButton}
            </ButtonLink>
          </>
        ) : (
          <Todo what={t.registerMissing} />
        )}
        <ButtonLink href="/testi" variant="secondary">
          {t.again}
        </ButtonLink>
      </section>
    </div>
  );
}

function Mistake({ mistake: { question, given, solution } }: { mistake: MarkedAnswer }) {
  const t = sq.result;
  return (
    <article className="flex flex-col gap-4 rounded-lg bg-white p-5">
      {question.type === "order" ? (
        <h4 className="font-semibold">{t.orderPrompt}</h4>
      ) : (
        <>
          {question.type === "reading" && (
            <p lang="de" className="text-muted whitespace-pre-line">
              {question.passage}
            </p>
          )}
          <h4 lang="de" className="font-semibold">
            {question.prompt}
          </h4>
        </>
      )}
      <dl className="grid gap-3 sm:grid-cols-2">
        <div>
          <dt className="text-sm text-muted">✗ {t.yourAnswer}</dt>
          <dd className="text-red">{given ? <del lang="de">{given}</del> : t.unknown}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">✓ {t.correctAnswer}</dt>
          <dd lang="de" className="font-semibold text-success">
            {solution}
          </dd>
        </div>
      </dl>
      <p>
        <strong>{t.why}:</strong> {question.explanation}
      </p>
    </article>
  );
}

function PlanItem({ day, hasMistakes }: { day: PlanDay; hasMistakes: boolean }) {
  const t = sq.result;
  return (
    <li className="border-b-2 border-ink">
      <details>
        <summary className="grid min-h-11 cursor-pointer grid-cols-[4.5rem_1fr] gap-x-3 py-4">
          <span className="text-muted">{t.day(day.day)}</span>
          <span className="font-semibold">
            {day.kind === "review" ? t.reviewTitle : `${t.kinds[day.kind]}: ${day.topic.title}`}
          </span>
        </summary>
        <div className="flex flex-col gap-4 pb-6">
          {day.kind === "review" ? (
            <p>{hasMistakes ? t.reviewText : t.reviewTextNoMistakes}</p>
          ) : (
            <>
              <p>{day.exercise.text}</p>
              <ol className="flex flex-col gap-3">
                {day.exercise.tasks.map(([prompt, answer]) => (
                  <li key={prompt} className="rounded-lg bg-white p-4">
                    <p className="font-semibold">{prompt}</p>
                    <details>
                      <summary className="flex min-h-11 cursor-pointer items-center text-red underline underline-offset-4">
                        {t.showAnswer}
                      </summary>
                      <p>{answer}</p>
                    </details>
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
      </details>
    </li>
  );
}
