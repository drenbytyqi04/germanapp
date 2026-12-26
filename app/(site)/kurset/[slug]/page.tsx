import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/page-intro";
import { Todo } from "@/components/todo";
import { ButtonLink } from "@/components/ui/button";
import { school } from "@/content/school";
import { LEVELS } from "@/lib/test/adaptive";
import { sq } from "@/messages/sq";

function Check() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="mt-0.5 size-6 shrink-0">
      <circle cx="12" cy="12" r="12" className="fill-gold" />
      <path d="M6.5 12.5l3.8 3.8 7.2-8" fill="none" strokeWidth="2.5" className="stroke-ink" />
    </svg>
  );
}

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return LEVELS.map((level) => ({ slug: level.toLowerCase() }));
}

const levelOf = (slug: string) => LEVELS.find((level) => level.toLowerCase() === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const level = levelOf((await params).slug);
  if (!level) return {};
  return { title: `${sq.courses.course} ${level}`, description: sq.levels[level].meaning };
}

export default async function CoursePage({ params }: Props) {
  const level = levelOf((await params).slug);
  if (!level) notFound();
  const text = sq.levels[level];
  const details = school.courses[level];

  return (
    <>
      <PageIntro title={`${sq.courses.course} ${level}: ${text.name}`}>
        <p>{text.meaning}</p>
      </PageIntro>
      <div className="page grid gap-12 py-14 lg:grid-cols-[1.6fr_1fr] lg:items-start lg:py-20">
        <div className="flex flex-col gap-10">
          <section className="flex flex-col gap-6">
            <h2 className="text-4xl">{sq.courses.learn}</h2>
            <ul className="flex flex-col gap-4 text-lg">
              {text.goals.map((goal) => (
                <li key={goal} className="flex max-w-prose gap-3">
                  <Check />
                  {goal}
                </li>
              ))}
            </ul>
          </section>
          {details ? (
            <section className="flex flex-col gap-4">
              <h2 className="text-4xl">{sq.courses.schedule}</h2>
              <p className="text-lg">{details.schedule}</p>
            </section>
          ) : (
            <Todo what={sq.courses.missing} />
          )}
        </div>
        <section className="flex flex-col items-start gap-4 rounded-3xl bg-white p-7">
          <h2 className="text-3xl">{sq.courses.unsure}</h2>
          <p>{sq.courses.unsureText}</p>
          <ButtonLink href="/testi">{sq.home.startTest}</ButtonLink>
        </section>
      </div>
    </>
  );
}
