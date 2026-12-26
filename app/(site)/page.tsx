import { Correction } from "@/components/correction";
import { CourseList } from "@/components/course-list";
import { Todo } from "@/components/todo";
import { ButtonLink } from "@/components/ui/button";
import { school } from "@/content/school";
import { examIsOpen, isLive } from "@/lib/stage";
import { sq } from "@/messages/sq";

export default function HomePage() {
  const { home } = sq;
  return (
    <div className="flex flex-col gap-20">
      <section className="page grid gap-10 pt-8 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:pt-16">
        <div className="flex flex-col items-start gap-6">
          <h1 className="text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">{home.title}</h1>
          <p className="max-w-prose text-lg text-muted">{home.lead}</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/testi">{home.startTest}</ButtonLink>
            <ButtonLink href={examIsOpen ? "/provimi" : "/kurset"} variant="secondary">
              {examIsOpen ? home.tryExam : home.seeCourses}
            </ButtonLink>
          </div>
        </div>
        <figure className="flex flex-col gap-4 rounded-lg bg-white p-6 sm:p-8">
          <figcaption className="text-muted">{home.example.label}</figcaption>
          <Correction {...home.example} />
          <p>{home.example.reason}</p>
        </figure>
      </section>

      <section className="page flex flex-col gap-8">
        <h2 className="text-3xl">{home.how.title}</h2>
        <ol className="grid gap-8 sm:grid-cols-3">
          {home.how.steps.map((step, index) => (
            <li key={step.title} className="flex flex-col gap-2">
              <span aria-hidden className="font-heading text-3xl font-bold text-red">
                {index + 1}
              </span>
              <h3 className="text-xl">{step.title}</h3>
              <p className="text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="page flex flex-col gap-8">
        <h2 className="text-3xl">{home.courses.title}</h2>
        <CourseList />
      </section>

      <section className="bg-sand py-14">
        <div className="page grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl">{home.sample.title}</h2>
            <p className="max-w-prose">{home.sample.honest}</p>
          </div>
          <div className="flex flex-col gap-4 rounded-lg bg-white p-6">
            <h3 className="text-xl">{home.sample.level}</h3>
            <dl>
              {home.sample.rows.map((row) => (
                <div key={row.group} className="flex flex-wrap justify-between gap-x-4 border-t border-ink/20 py-3">
                  <dt>{row.group}</dt>
                  <dd className="font-semibold">{row.score}</dd>
                </div>
              ))}
            </dl>
            <p className="text-sm text-muted">{home.sample.note}</p>
          </div>
        </div>
      </section>

      {(school.teacher || !isLive) && (
        <section className="page flex flex-col gap-4">
          <h2 className="text-3xl">{home.teacher.title}</h2>
          {school.teacher ? (
            <>
              <h3 className="text-xl">{school.teacher.name}</h3>
              <p className="max-w-prose">{school.teacher.biography}</p>
            </>
          ) : (
            <Todo what={home.teacher.missing} />
          )}
        </section>
      )}

      <section className="page flex flex-col gap-6">
        <h2 className="text-3xl">{home.faq.title}</h2>
        <div className="border-t border-ink/20">
          {home.faq.items.map((item) => (
            <details key={item.q} className="border-b border-ink/20">
              <summary className="min-h-11 cursor-pointer py-4 font-semibold">{item.q}</summary>
              <p className="max-w-prose pb-5 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="page flex flex-col items-start gap-4">
        <h2 className="text-3xl">{home.register.title}</h2>
        <p>{home.register.text}</p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/testi">{home.startTest}</ButtonLink>
          {(school.contact || !isLive) && (
            <ButtonLink href="/kontakt" variant="secondary">
              {home.register.contact}
            </ButtonLink>
          )}
        </div>
      </section>
    </div>
  );
}
