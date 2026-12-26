import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { isLive } from "@/lib/stage";
import { sq } from "@/messages/sq";

export const metadata: Metadata = { title: sq.privacy.title };

export default function PrivacyPage() {
  return (
    <div className="page flex flex-col gap-8">
      <PageIntro title={sq.privacy.title} />
      {!isLive && <p className="text-red">{sq.privacy.draft}</p>}
      {sq.privacy.sections.map((section) => (
        <section key={section.title} className="flex max-w-prose flex-col gap-2">
          <h2 className="text-xl">{section.title}</h2>
          <p>{section.text}</p>
        </section>
      ))}
    </div>
  );
}
