import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/page-intro";
import { Todo } from "@/components/todo";
import { ButtonLink } from "@/components/ui/button";
import { school } from "@/content/school";
import { LEVELS } from "@/lib/test/adaptive";
import { sq } from "@/messages/sq";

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
    <div className="page flex flex-col gap-10">
      <PageIntro title={`${sq.courses.course} ${level}: ${text.name}`} lead={text.meaning} />
      <section className="flex flex-col gap-4">
        <h2 className="text-2xl">{sq.courses.learn}</h2>
        <ul className="max-w-prose border-t border-ink/20">
          {text.goals.map((goal) => (
            <li key={goal} className="border-b border-ink/20 py-3">
              {goal}
            </li>
          ))}
        </ul>
      </section>
      {details ? (
        <section className="flex flex-col gap-4">
          <h2 className="text-2xl">{sq.courses.schedule}</h2>
          <p>{details.schedule}</p>
        </section>
      ) : (
        <Todo what={sq.courses.missing} />
      )}
      <section className="flex flex-col items-start gap-4 rounded-lg bg-sand p-6">
        <h2 className="text-2xl">{sq.courses.unsure}</h2>
        <p>{sq.courses.unsureText}</p>
        <ButtonLink href="/testi" variant="secondary">
          {sq.home.startTest}
        </ButtonLink>
      </section>
    </div>
  );
}
