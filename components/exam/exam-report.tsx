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
    <div className="flex flex-col gap-12">
      <section className="flex flex-col gap-4">
        <h2 className="text-3xl">{result.status === "scored" ? t.percent(result.percent) : t[result.status]}</h2>
        <p>{result.status === "scored" ? t.disclaimer : t.noScore[result.status]}</p>
        {result.status === "scored" && (
          <p className="rounded-lg border-2 border-dashed border-red px-4 py-3 text-red">{t.sampleNote}</p>
        )}
      </section>

      {result.status === "scored" && (
        <>
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl">{t.criteriaTitle}</h2>
            <dl className="border-t border-ink/20">
              {CRITERIA.map((key) => (
                <div key={key} className="border-b border-ink/20 py-3">
                  <dt className="flex justify-between gap-4 font-semibold">
                    <span>{t.criteria[key]}</span>
                    <span>{t.score(result.evaluation.criteria[key].score)}</span>
                  </dt>
                  <dd className="text-muted">{result.evaluation.criteria[key].reason_sq}</dd>
                </div>
              ))}
            </dl>
            <p className="text-sm text-muted">{t.noPronunciation}</p>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-2xl">{t.mistakes}</h2>
            {result.evaluation.mistakes.length === 0 && <p>{t.noMistakes}</p>}
            {result.evaluation.mistakes.map((mistake) => (
              <article key={mistake.said} className="flex flex-col gap-3 rounded-lg bg-white p-5">
                <dl className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <dt className="text-sm text-muted">✗ {t.said}</dt>
                    <dd className="text-red">
                      <del lang="de">{mistake.said}</del>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted">✓ {sq.result.correctAnswer}</dt>
                    <dd lang="de" className="font-semibold text-success">
                      {mistake.correct}
                    </dd>
                  </div>
                </dl>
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
        <h2 className="text-2xl">{t.transcript}</h2>
        <ol className="flex flex-col gap-3">
          {turns.map((turn, index) => (
            <TurnItem key={index} turn={turn} />
          ))}
        </ol>
      </section>
      <Button variant="secondary" className="self-start" onClick={onAgain}>
        {t.again}
      </Button>
    </div>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-2xl">{title}</h2>
      <ul className="list-disc pl-5">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
