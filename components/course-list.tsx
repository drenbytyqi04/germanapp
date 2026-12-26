import Link from "next/link";
import { LEVELS, type Level } from "@/lib/test/adaptive";
import { sq } from "@/messages/sq";

/** Each level stands one step above the last. */
const STEPS: Record<Level, string> = {
  A1: "bg-white md:min-h-72",
  A2: "bg-sand md:min-h-88",
  B1: "bg-gold md:min-h-104",
  B2: "on-dark bg-ink text-cream md:min-h-120",
};

export function CourseList() {
  return (
    <ol className="flex flex-col overflow-hidden rounded-3xl md:flex-row md:items-end md:rounded-none">
      {LEVELS.map((level) => (
        <li key={level} className="md:flex-1">
          <Link
            href={`/kurset/${level.toLowerCase()}`}
            className={`group grid grid-cols-[5.5rem_1fr] gap-x-4 p-6 -outline-offset-4! md:flex md:flex-col md:rounded-t-3xl ${STEPS[level]}`}
          >
            <span className="display row-span-2 text-7xl md:text-8xl">{level}</span>
            <span className="font-heading text-2xl font-bold decoration-3 underline-offset-4 group-hover:underline md:mt-6">
              {sq.levels[level].name}
            </span>
            <span className="text-pretty md:mt-2">{sq.levels[level].meaning}</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
