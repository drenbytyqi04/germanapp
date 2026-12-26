import { AnswerDots } from "@/components/brand";
import { CorrectedWords } from "@/components/correction";
import { PageIntro } from "@/components/page-intro";
import { DraftNote } from "@/components/todo";
import { Button } from "@/components/ui/button";
import type { ExamResult } from "@/lib/exam/evaluate";
import { CRITERIA, type Turn } from "@/lib/exam/schema";
import { sq } from "@/messages/sq";
import { TurnItem } from "./exam";

/** Help for Albanian speakers by topic key. */
export type TopicHelp = Record<string, string>;

const t = sq.exam.report;

export function ExamReport({
  turns,
  result,
  topicHelp,
  onAgain,
}: {
  turns: Turn[];
  result: ExamResult;
  topicHelp: TopicHelp;
  onAgain: () => void;
}) {
  return (
    <>
      <PageIntro title={result.status === "scored" ? t.percent(result.percent) : t[result.status]}>
        <p>{result.status === "scored" ? t.disclaimer : t.noScore[result.status]}</p>
      </PageIntro>
      <div className="page flex flex-col gap-16 py-14 lg:py-20">
        {result.status === "scored" && <DraftNote>{t.sampleNote}</DraftNote>}

      {result.status === "scored" && (
        <>
          <section className="flex flex-col gap-4">
            <h2 className="display text-4xl sm:text-5xl">{t.criteriaTitle}</h2>
            <dl className="grid gap-4 md:grid-cols-2">
              {CRITERIA.map((key) => (
                <div key={key} className="flex flex-col gap-3 rounded-3xl bg-white p-6">
                  <dt className="font-heading text-2xl font-bold">{t.criteria[key]}</dt>
                  <dd className="flex items-center gap-3 font-semibold">
                    <AnswerDots correct={result.evaluation.criteria[key].score} answered={5} />
                    {t.score(result.evaluation.criteria[key].score)}
                  </dd>
                  <dd>{result.evaluation.criteria[key].reason_sq}</dd>
                </div>
              ))}
            </dl>
            <p className="text-sm text-muted">{t.noPronunciation}</p>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="display text-4xl sm:text-5xl">{t.mistakes}</h2>
            {result.evaluation.mistakes.length === 0 && <p>{t.noMistakes}</p>}
            {result.evaluation.mistakes.map((mistake) => (
              <article key={mistake.said} className="flex flex-col gap-3 rounded-3xl bg-white p-6">
                <p lang="de" className="font-heading text-2xl leading-relaxed font-bold">
                  <CorrectedWords wrong={mistake.said} right={mistake.correct} />
                </p>
                <p>
                  <strong>{sq.result.why}:</strong> {mistake.explanation_sq}
                </p>
                <details>
                  <summary className="flex min-h-11 cursor-pointer items-center text-red underline underline-offset-4">
                    {sq.result.help}
                  </summary>
                  <p>{topicHelp[mistake.topic]}</p>
                </details>
              </article>
            ))}
          </section>

          <section className="grid gap-8 sm:grid-cols-2">
            <List title={t.strengths} items={result.evaluation.strengths_sq} />
            <List title={t.nextSteps} items={result.evaluation.next_steps_sq} />
          </section>
        </>
      )}

      <section className="flex flex-col gap-4">
        <h2 className="display text-4xl sm:text-5xl">{t.transcript}</h2>
        <ol className="flex max-w-2xl flex-col gap-3">
          {turns.map((turn, index) => (
            <TurnItem key={index} turn={turn} />
          ))}
        </ol>
      </section>
      <Button variant="secondary" className="self-start" onClick={onAgain}>
        {t.again}
      </Button>
      </div>
    </>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="display text-4xl sm:text-5xl">{title}</h2>
      <ul className="list-disc pl-5 text-lg">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
