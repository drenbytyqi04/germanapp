import { sq } from "@/messages/sq";

/**
 * The mark is an "ë": Albanian writes two dots on e, German on a, o and u.
 * The two dots are the school's sign and return as answer dots and as the waiting sign.
 */
export function Mark({ className = "size-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden className={className}>
      <circle cx="20" cy="20" r="20" className="fill-ink" />
      <path d="M12.5 23.5H27.5A7.5 7.5 0 1 0 25 29.1" fill="none" strokeWidth="4" className="stroke-cream" />
      <circle cx="15.8" cy="10" r="2.7" className="fill-gold" />
      <circle cx="24.2" cy="10" r="2.7" className="fill-gold" />
    </svg>
  );
}

export function Wordmark() {
  return <span className="font-heading text-xl font-extrabold tracking-tight [font-stretch:82%]">{sq.site.name}</span>;
}

/** Shown while the visitor waits. Always placed next to text that says what is happening. */
export function WaitingDots() {
  return (
    <span aria-hidden className="inline-flex gap-1.5 pt-1.5">
      <span className="dot-wait size-2.5 rounded-full bg-current" />
      <span className="dot-wait size-2.5 rounded-full bg-current [animation-delay:-0.9s]" />
    </span>
  );
}

/** One dot per answer, filled when correct, so nobody mistakes three answers for a full score. */
export function AnswerDots({ correct, answered }: { correct: number; answered: number }) {
  return (
    <span aria-hidden className="flex flex-wrap gap-1.5">
      {Array.from({ length: answered }, (_, index) => (
        <span key={index} className={`size-4 rounded-full border-2 border-ink ${index < correct ? "bg-ink" : ""}`} />
      ))}
    </span>
  );
}
