import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { sq } from "@/messages/sq";

export const metadata: Metadata = { title: sq.about.title, description: sq.about.lead };

export default function AboutPage() {
  return (
    <>
      <PageIntro title={sq.about.title}>
        <p>{sq.about.lead}</p>
      </PageIntro>
      <section className="page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-20">
        <p aria-hidden className="display text-[42vw] leading-[0.8]! lg:text-[18rem]">
          ë<span className="text-red">ü</span>
        </p>
        <div className="flex flex-col gap-4">
          <h2 className="display text-5xl">{sq.about.dots.title}</h2>
          <p className="max-w-prose text-lg">{sq.about.dots.text}</p>
        </div>
      </section>
      <div className="page grid gap-10 pb-20 md:grid-cols-3">
        {sq.about.principles.map((item) => (
          <section key={item.title} className="flex flex-col gap-3">
            <h2 className="text-3xl">{item.title}</h2>
            <p className="text-lg text-muted">{item.text}</p>
          </section>
        ))}
      </div>
    </>
  );
}
