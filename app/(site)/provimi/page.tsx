import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Exam } from "@/components/exam/exam";
import { examIsOpen } from "@/lib/stage";
import { topics } from "@/lib/test/questions";
import { sq } from "@/messages/sq";

export const metadata: Metadata = { title: sq.exam.title, description: sq.exam.lead };

export default function ExamPage() {
  if (!examIsOpen) notFound();
  return (
    <Exam topicHelp={Object.fromEntries(topics.map((topic) => [topic.key, topic.help]))} />
  );
}
