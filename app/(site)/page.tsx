import { AnswerDots } from "@/components/brand";
import { CourseList } from "@/components/course-list";
import { Faq } from "@/components/faq";
import { TryIt } from "@/components/home/try-it";
import { Todo } from "@/components/todo";
import { ButtonLink } from "@/components/ui/button";
import { school } from "@/content/school";
import { registrationIsOpen } from "@/lib/registration";
import { examIsOpen, isLive } from "@/lib/stage";
import { sq } from "@/messages/sq";

const { home } = sq;
const sectionTitle = "display text-5xl sm:text-6xl";

export default function HomePage() {
  return (
    <>
      <section className="bg-gold">
        <div className="page grid gap-12 pt-6 pb-14 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:pt-12 lg:pb-24">
          <div className="flex flex-col items-start gap-7">
            <h1 className="display text-[3.4rem] sm:text-7xl lg:text-8xl">{home.title}</h1>
            <p className="max-w-md text-lg sm:text-xl">{home.lead}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/testi" variant="dark">
                {home.startTest}
              </ButtonLink>
              <ButtonLink href={examIsOpen ? "/provimi" : "/kurset"} variant="secondary">
                {examIsOpen ? home.tryExam : home.seeCourses}
              </ButtonLink>
            </div>
          </div>
          <TryIt />
        </div>
      </section>

      <section className="page grid gap-10 py-20 lg:grid-cols-[1fr_1.6fr] lg:py-28">
        <h2 className={sectionTitle}>{home.how.title}</h2>
        <ol className="flex flex-col gap-10">
          {home.how.steps.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[4rem_1fr] grid-rows-[auto_1fr] gap-x-4 sm:grid-cols-[6rem_1fr]">
              <span aria-hidden className="display row-span-2 text-7xl text-red sm:text-8xl">
                {index + 1}
              </span>
              <h3 className="text-2xl sm:text-3xl">{step.title}</h3>
              <p className="mt-1 max-w-prose text-lg text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="page flex flex-col gap-10">
        <h2 className={sectionTitle}>{home.courses.title}</h2>
        <CourseList />
      </section>

      <section className="page grid gap-10 py-20 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-28">
        <div className="flex flex-col gap-5">
          <h2 className={sectionTitle}>{home.sample.title}</h2>
          <p className="max-w-prose text-lg text-muted">{home.sample.honest}</p>
        </div>
        <div className="flex flex-col gap-6 rounded-3xl bg-white p-6 sm:p-9">
          <h3 className="text-3xl">{home.sample.level}</h3>
          <dl className="flex flex-col gap-5">
            {home.sample.rows.map((row) => (
              <div key={row.group} className="flex flex-col gap-1.5">
                <dt className="font-semibold">{row.group}</dt>
                <dd className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                  <AnswerDots correct={row.correct} answered={row.answered} />
                  {sq.result.score(row.correct, row.answered)}
                </dd>
              </div>
            ))}
          </dl>
          <p className="text-sm text-muted">{home.sample.note}</p>
        </div>
      </section>

      {(school.teacher || !isLive) && (
        <section className="page flex flex-col gap-5 pb-20 lg:pb-28">
          <h2 className={sectionTitle}>{home.teacher.title}</h2>
          {school.teacher ? (
            <>
              <h3 className="text-2xl">{school.teacher.name}</h3>
              <p className="max-w-prose text-lg">{school.teacher.biography}</p>
            </>
          ) : (
            <Todo what={home.teacher.missing} />
          )}
        </section>
      )}

      <section className="page grid gap-10 pb-20 lg:grid-cols-[1fr_1.6fr] lg:pb-28">
        <h2 className={sectionTitle}>{home.faq.title}</h2>
        <Faq items={home.faq.items} />
      </section>

      <section className="on-dark bg-red text-white">
        <div className="page flex flex-col items-start gap-6 py-16 lg:py-24">
          <h2 className="display text-6xl sm:text-8xl">{home.register.title}</h2>
          <p className="text-lg">{home.register.text}</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/testi">{home.startTest}</ButtonLink>
            {registrationIsOpen() ? (
              <ButtonLink href="/regjistrohu" variant="light">
                {sq.registration.title}
              </ButtonLink>
            ) : (
              (school.contact || !isLive) && (
                <ButtonLink href="/kontakt" variant="light">
                  {home.register.contact}
                </ButtonLink>
              )
            )}
          </div>
        </div>
      </section>
    </>
  );
}
