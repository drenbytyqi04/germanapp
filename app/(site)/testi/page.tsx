import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { StartForm } from "@/components/test/start-form";
import { ButtonLink } from "@/components/ui/button";
import { DraftNote } from "@/components/todo";
import { BANK_APPROVED } from "@/content/bank";
import { testIsOpen } from "@/lib/stage";
import { readSession, replay } from "@/lib/test/session";
import { sq } from "@/messages/sq";

export const metadata: Metadata = { title: sq.test.title, description: sq.test.lead };

export default async function TestPage() {
  const session = await readSession();
  const finished = session !== null && replay(session).progress.done;

  return (
    <>
      <PageIntro title={sq.test.title}>
        <p>{sq.test.lead}</p>
      </PageIntro>
      <div className="page flex flex-col gap-10 py-14 lg:py-20">
      {!testIsOpen ? (
        <p className="rounded-3xl bg-white p-7 text-lg">{sq.test.closed}</p>
      ) : (
        <>
          {!BANK_APPROVED && <DraftNote>{sq.test.draft}</DraftNote>}
          {session && (
            <div className="flex flex-col items-start gap-4 rounded-3xl bg-sand p-7">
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
    </>
  );
}
