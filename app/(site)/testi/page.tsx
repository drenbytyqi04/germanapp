import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { StartForm } from "@/components/test/start-form";
import { ButtonLink } from "@/components/ui/button";
import { BANK_APPROVED } from "@/content/bank";
import { testIsOpen } from "@/lib/stage";
import { readSession, replay } from "@/lib/test/session";
import { sq } from "@/messages/sq";

export const metadata: Metadata = { title: sq.test.title, description: sq.test.lead };

export default async function TestPage() {
  const session = await readSession();
  const finished = session !== null && replay(session).progress.done;

  return (
    <div className="page flex max-w-3xl flex-col gap-10">
      <PageIntro title={sq.test.title} lead={sq.test.lead} />
      {!testIsOpen ? (
        <p className="rounded-lg bg-sand p-6">{sq.test.closed}</p>
      ) : (
        <>
          {!BANK_APPROVED && <p className="rounded-lg border-2 border-dashed border-red px-4 py-3 text-red">{sq.test.draft}</p>}
          {session && (
            <div className="flex flex-col items-start gap-4 rounded-lg bg-sand p-6">
              <p>{finished ? sq.test.finishedNote : sq.test.restartNote}</p>
              <ButtonLink href={finished ? "/testi/rezultati" : "/testi/pyetjet"}>
                {finished ? sq.test.seeResult : sq.test.resume}
              </ButtonLink>
            </div>
          )}
          <StartForm />
        </>
      )}
    </div>
  );
}
