import { isLive } from "@/lib/stage";
import { sq } from "@/messages/sq";

/** A note for the school's own team. Never placed where the live site can show it. */
export function DraftNote({ children }: { children: React.ReactNode }) {
  return <p className="rounded-2xl border-2 border-dashed border-red bg-cream px-5 py-4 text-red">{children}</p>;
}

/** Marks a fact the school has not supplied yet. Renders nothing on the live site. */
export function Todo({ what }: { what: string }) {
  if (isLive) return null;
  return (
    <DraftNote>
      {sq.todo} {what}
    </DraftNote>
  );
}
