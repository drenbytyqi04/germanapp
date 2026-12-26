import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { sq } from "@/messages/sq";

export const metadata: Metadata = { title: sq.about.title, description: sq.about.lead };

export default function AboutPage() {
  return (
    <div className="page flex flex-col gap-10">
      <PageIntro title={sq.about.title} lead={sq.about.lead} />
      <div className="grid gap-8 sm:grid-cols-3">
        {sq.about.principles.map((item) => (
          <section key={item.title} className="flex flex-col gap-2 border-t-2 border-ink pt-4">
            <h2 className="text-xl">{item.title}</h2>
            <p className="text-muted">{item.text}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
