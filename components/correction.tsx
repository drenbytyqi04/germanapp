import { sq } from "@/messages/sq";

/** Longer answers may wrap, and one drawn line cannot follow several lines of text. */
const PEN_MAX_LENGTH = 16;

/** The answer struck through in red pen, and the right one marked in gold beside it. */
export function CorrectedWords({ wrong, right }: { wrong: string | null; right: string }) {
  return (
    <>
      {wrong && (
        <>
          <span className="sr-only" lang="sq">
            {sq.result.yourAnswer}:{" "}
          </span>
          {wrong.length > PEN_MAX_LENGTH ? (
            <del className="text-red decoration-3">{wrong}</del>
          ) : (
            <del className="relative inline-block text-red no-underline">
              {wrong}
              <svg
                viewBox="0 0 100 20"
                preserveAspectRatio="none"
                aria-hidden
                className="pen-stroke absolute -inset-x-1 top-[38%] h-[0.45em] w-[calc(100%+0.5rem)]"
              >
                <path
                  d="M1 13C22 7 41 15 60 8S88 11 99 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </del>
          )}{" "}
        </>
      )}
      <span className="sr-only" lang="sq">
        {sq.result.correctAnswer}:{" "}
      </span>
      <ins className="rounded-md bg-gold box-decoration-clone px-1.5 text-ink no-underline">{right}</ins>
    </>
  );
}

/** Splits a sentence at its gap. Returns null when it has none. */
export function splitGap(sentence: string): [before: string, after: string] | null {
  const parts = sentence.split("___");
  return parts.length === 2 ? [parts[0]!, parts[1]!] : null;
}
