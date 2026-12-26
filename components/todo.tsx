import { isLive } from "@/lib/stage";
import { sq } from "@/messages/sq";

/** Marks a fact the school has not supplied yet. Renders nothing on the live site. */
export function Todo({ what }: { what: string }) {
  if (isLive) return null;
  return (
    <p className="rounded-lg border-2 border-dashed border-red px-4 py-3 text-red">
      {sq.todo} {what}
    </p>
  );
}
