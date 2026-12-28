import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { DraftNote } from "@/components/todo";
import { registrationIsOpen } from "@/lib/registration";
import { isLive } from "@/lib/stage";
import { sq } from "@/messages/sq";

export const metadata: Metadata = { title: sq.privacy.title };

export default function PrivacyPage() {
  return (
    <>
      <PageIntro title={sq.privacy.title} />
      <div className="page flex flex-col gap-10 py-14 lg:py-20">
      {!isLive && <DraftNote>{sq.privacy.draft}</DraftNote>}
      {[...sq.privacy.sections, ...(registrationIsOpen() ? sq.privacy.registration : [])].map((section) => (
        <section key={section.title} className="flex max-w-prose flex-col gap-2">
          <h2 className="text-3xl">{section.title}</h2>
          <p>{section.text}</p>
        </section>
      ))}
      </div>
    </>
  );
}
