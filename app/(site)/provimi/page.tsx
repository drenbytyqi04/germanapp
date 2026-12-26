import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Exam } from "@/components/exam/exam";
import { PageIntro } from "@/components/page-intro";
import { examIsOpen } from "@/lib/stage";
import { topics } from "@/lib/test/questions";
import { sq } from "@/messages/sq";

export const metadata: Metadata = { title: sq.exam.title, description: sq.exam.lead };

export default function ExamPage() {
  if (!examIsOpen) notFound();
  return (
    <div className="page flex max-w-3xl flex-col gap-10">
      <PageIntro title={sq.exam.title} lead={sq.exam.lead} />
      <Exam topicHelp={Object.fromEntries(topics.map((topic) => [topic.key, topic.help]))} />
    </div>
  );
}
