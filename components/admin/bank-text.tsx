import type { ExerciseSource, QuestionSource, TopicSource } from "@/content/bank/types";
import { sq } from "@/messages/sq";

const t = sq.admin.review;

function Heading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="text-2xl">
      {children} <span className="font-sans text-base font-normal text-muted">{id}</span>
    </h2>
  );
}

/** One question with its answers and explanation, as the teacher checks it. */
export function QuestionText({ question }: { question: QuestionSource }) {
  const passage =
    question.type === "listening" ? question.script : question.type === "reading" ? question.passage : undefined;
  const typed = question.type === "cloze" || question.type === "order";
  const right = typed ? question.accepted : [question.correct];
  const wrong = typed ? [] : question.wrong;

  return (
    <>
      <Heading id={question.key}>{t.skills[question.skill]}</Heading>
      {passage && (
        <div className="rounded-2xl bg-cream px-4 py-3">
          {question.type === "listening" && <p className="font-semibold">{t.script}</p>}
          <p lang="de" className="whitespace-pre-line">
            {passage}
          </p>
          {question.type === "listening" && question.audio && (
            <audio controls preload="none" src={question.audio} aria-label={sq.question.play} className="mt-3 w-full" />
          )}
        </div>
      )}
      <p lang={question.type === "order" ? undefined : "de"} className="text-xl font-semibold">
        {question.type === "order" ? t.order : question.prompt}
      </p>
      <Answers title={right.length > 1 ? t.rightMany : t.right} answers={right} mark="✓" className="font-semibold" />
      {wrong.length > 0 && <Answers title={t.wrong} answers={wrong} mark="✗" />}
      <div>
        <h3 className="font-sans text-base font-semibold">{sq.result.why}</h3>
        <p className="max-w-prose">{question.explanation}</p>
      </div>
    </>
  );
}

function Answers({ title, answers, mark, className }: { title: string; answers: string[]; mark: string; className?: string }) {
  return (
    <div>
      <h3 className="font-sans text-base font-normal text-muted">{title}</h3>
      <ul lang="de" className={className}>
        {answers.map((answer) => (
          <li key={answer}>
            <span aria-hidden>{mark} </span>
            {answer}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The help for Albanian speakers and the plan exercises of one topic. */
export function TopicText({ topic }: { topic: TopicSource }) {
  return (
    <>
      <Heading id={topic.key}>{topic.title}</Heading>
      <div>
        <h3 className="font-sans text-base font-semibold">{sq.result.help}</h3>
        <p className="max-w-prose">{topic.help}</p>
      </div>
      <Exercise title={t.learn} exercise={topic.learn} />
      <Exercise title={t.practice} exercise={topic.practice} />
    </>
  );
}

function Exercise({ title, exercise }: { title: string; exercise: ExerciseSource }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="font-sans text-base font-semibold">{title}</h3>
      <p className="max-w-prose">{exercise.text}</p>
      <ol className="list-decimal pl-5">
        {exercise.tasks.map(([prompt, answer]) => (
          <li key={prompt}>
            {prompt}
            <br />
            <span className="font-semibold">
              <span aria-hidden>✓ </span>
              {answer}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
