import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AnswerDots } from "@/components/brand";
import { CorrectedWords, splitGap } from "@/components/correction";
import { Chevron } from "@/components/faq";
import { RegistrationForm } from "@/components/registration/registration-form";
import { ShareButton } from "@/components/test/share-button";
import { Todo } from "@/components/todo";
import { ButtonLink } from "@/components/ui/button";
import { school } from "@/content/school";
import { registrationIsOpen } from "@/lib/registration";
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
  const open = registrationIsOpen();

  return (
    <>
      <div className="bg-gold">
        <div className="page grid gap-10 pt-8 pb-12 sm:pt-14 sm:pb-16 lg:grid-cols-[1.6fr_1fr] lg:items-end">
          <div className="flex flex-col items-start gap-5 text-lg">
            <p>{t.title}</p>
            <h1 className="display text-6xl sm:text-8xl">{course ? t.course(course) : t.beyond}</h1>
            <p className="max-w-prose">{course ? sq.levels[course].meaning : t.beyondText}</p>
            <p className="max-w-prose">{result.completedLevel ? t.completed(result.completedLevel) : t.completedNone}</p>
            <div className="flex flex-wrap items-start gap-3">
              {course && (
                <ButtonLink href={`/kurset/${course.toLowerCase()}`} variant="dark">
                  {t.courseLink(course)}
                </ButtonLink>
              )}
              <ShareButton level={course ?? "B2+"} />
            </div>
          </div>
          <p className="max-w-prose">
            {t.confidence[result.confidence](result.answered)} {t.official}
          </p>
        </div>
      </div>

      <div className="page flex flex-col gap-20 py-14 lg:py-20">
        <section className="flex flex-col gap-8">
          <h2 className={sectionTitle}>{t.skills}</h2>
          <dl className="grid gap-4 md:grid-cols-3">
            {report.skills.map(({ group, correct, answered }) => (
              <div key={group} className="flex flex-col gap-3 rounded-3xl bg-white p-6">
                <dt className="font-heading text-2xl font-bold">{t.skillGroups[group]}</dt>
                <dd className="mt-auto flex flex-col gap-2">
                  <AnswerDots correct={correct} answered={answered} />
                  <span>
                    {t.score(correct, answered)}
                    {answered < MIN_ANSWERS_FOR_SCORE && `, ${t.fewAnswers}`}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
          {report.mistakes.length > 0 && (
            <nav aria-label={t.jump} className="flex flex-wrap items-center gap-3">
              <span aria-hidden>{t.jump}</span>
              <ButtonLink href="#gabimet" variant="secondary">
                {t.jumpMistakes}
              </ButtonLink>
              <ButtonLink href="#plani" variant="secondary">
                {t.jumpPlan}
              </ButtonLink>
            </nav>
          )}
        </section>

        <section id="gabimet" className="flex scroll-mt-6 flex-col gap-12">
          <h2 className={sectionTitle}>{report.mistakes.length ? t.mistakes(report.mistakes.length) : t.noMistakes}</h2>
          {report.weakTopics.map((topic) => (
            <div key={topic.key} className="grid gap-5 lg:grid-cols-[1fr_2fr] lg:gap-10">
              <div className="flex flex-col gap-4 lg:sticky lg:top-6 lg:self-start">
                <h3 className="text-3xl">{topic.title}</h3>
                <details className="group rounded-2xl bg-sand">
                  <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-3 rounded-2xl px-5 py-3 font-semibold">
                    {t.help}
                    <Chevron />
                  </summary>
                  <p className="px-5 pb-5">{topic.help}</p>
                </details>
              </div>
              <div className="flex flex-col gap-4">
                {report.mistakes
                  .filter((mistake) => mistake.question.topic === topic.key)
                  .map((mistake) => (
                    <Mistake key={mistake.question.key} mistake={mistake} />
                  ))}
              </div>
            </div>
          ))}
        </section>

        <section id="plani" className="grid scroll-mt-6 gap-8 lg:grid-cols-[1fr_2fr] lg:gap-10">
          <div className="flex flex-col gap-4">
            <h2 className={sectionTitle}>{t.plan}</h2>
            <p className="max-w-prose text-lg">{report.mistakes.length ? t.planLead : t.planLeadNoMistakes}</p>
          </div>
          <ol className="flex flex-col gap-3">
            {report.plan.map((day) => (
              <PlanItem key={day.day} day={day} hasMistakes={report.mistakes.length > 0} />
            ))}
          </ol>
        </section>

        <section className="on-dark flex flex-col items-start gap-5 rounded-3xl bg-ink p-7 text-cream sm:p-12">
          {(open || school.contact || !isLive) && <h2 className={sectionTitle}>{t.register}</h2>}
          {open && (
            <div className="w-full max-w-2xl">
              <RegistrationForm known={{ level: course ?? "above_B2", goal: session.goal }} />
            </div>
          )}
          {school.contact ? (
            <>
              <p className="max-w-prose text-lg">{t.registerText}</p>
              <ButtonLink
                href={whatsappLink(school.contact.whatsapp, t.registerMessage(course, sq.test.goals[session.goal]))}
              >
                {t.registerButton}
              </ButtonLink>
            </>
          ) : (
            !open && <Todo what={t.registerMissing} />
          )}
          <ButtonLink href="/testi" variant="light">
            {t.again}
          </ButtonLink>
        </section>
      </div>
    </>
  );
}

const sectionTitle = "display text-5xl sm:text-6xl";

function Mistake({ mistake: { question, given, solution } }: { mistake: MarkedAnswer }) {
  const t = sq.result;
  const prompt = question.type === "order" ? null : question.prompt;
  const gap = prompt ? splitGap(prompt) : null;
  const words = <CorrectedWords wrong={given} right={solution} />;
  return (
    <article className="flex flex-col gap-4 rounded-3xl bg-white p-6">
      {question.type === "reading" && (
        <p lang="de" className="rounded-2xl bg-cream p-4 whitespace-pre-line">
          {question.passage}
        </p>
      )}
      {question.type === "listening" && (
        <div className="flex flex-col gap-3 rounded-2xl bg-cream p-4">
          <audio controls preload="none" src={question.audio} aria-label={sq.question.play} className="w-full" />
          <p lang="de" className="whitespace-pre-line">
            {question.script}
          </p>
        </div>
      )}
      {gap ? (
        <h4 lang="de" className={sentenceClass}>
          {gap[0]}
          {words}
          {gap[1]}
        </h4>
      ) : (
        <>
          <h4 lang={prompt ? "de" : undefined} className="text-lg font-semibold">
            {prompt ?? t.orderPrompt}
          </h4>
          <p lang="de" className={sentenceClass}>
            {words}
          </p>
        </>
      )}
      {!given && <p className="font-semibold text-red">{t.unknownAnswer}</p>}
      <p className="text-lg text-pretty">
        <strong>{t.why}:</strong> {question.explanation}
      </p>
    </article>
  );
}

const sentenceClass = "font-heading text-2xl leading-relaxed font-bold";

function PlanItem({ day, hasMistakes }: { day: PlanDay; hasMistakes: boolean }) {
  const t = sq.result;
  return (
    <li>
      <details className="group rounded-3xl bg-white">
        <summary className="flex min-h-16 cursor-pointer items-center gap-4 rounded-3xl px-5 py-4">
          <span className="shrink-0 rounded-full bg-gold px-3 py-1 font-semibold">{t.day(day.day)}</span>
          <span className="flex-1 text-lg font-semibold">
            {day.kind === "review" ? t.reviewTitle : `${t.kinds[day.kind]}: ${day.topic.title}`}
          </span>
          <Chevron />
        </summary>
        <div className="flex flex-col gap-5 px-5 pb-6">
          {day.kind === "review" ? (
            <p>{hasMistakes ? t.reviewText : t.reviewTextNoMistakes}</p>
          ) : (
            <>
              <p className="max-w-prose">{day.exercise.text}</p>
              <ol className="flex flex-col gap-3">
                {day.exercise.tasks.map(([prompt, answer]) => (
                  <li key={prompt} className="rounded-2xl bg-cream px-4 pt-4 pb-1">
                    <p className="text-lg font-semibold">{prompt}</p>
                    <details>
                      <summary className="flex min-h-11 cursor-pointer items-center text-red underline underline-offset-4">
                        {t.showAnswer}
                      </summary>
                      <p className="pb-3">
                        <span className="rounded-md bg-gold box-decoration-clone px-1.5 font-semibold">{answer}</span>
                      </p>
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
