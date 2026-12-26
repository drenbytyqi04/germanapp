import Link from "next/link";
import { LEVELS } from "@/lib/test/adaptive";
import { sq } from "@/messages/sq";

export function CourseList() {
  return (
    <ul className="border-t-2 border-ink">
      {LEVELS.map((level) => (
        <li key={level} className="border-b-2 border-ink">
          <Link
            href={`/kurset/${level.toLowerCase()}`}
            className="group grid grid-cols-[4rem_1fr] gap-x-4 py-5 hover:bg-sand sm:grid-cols-[7rem_12rem_1fr] sm:items-baseline"
          >
            <span className="font-heading text-4xl font-bold">{level}</span>
            <span className="self-center font-heading sm:self-auto text-xl font-bold underline-offset-4 group-hover:underline">
              {sq.levels[level].name}
            </span>
            <span className="col-start-2 text-muted sm:col-start-3">{sq.levels[level].meaning}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
