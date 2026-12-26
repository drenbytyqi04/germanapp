import type { Metadata } from "next";
import { CourseList } from "@/components/course-list";
import { PageIntro } from "@/components/page-intro";
import { ButtonLink } from "@/components/ui/button";
import { sq } from "@/messages/sq";

export const metadata: Metadata = { title: sq.courses.title, description: sq.courses.lead };

export default function CoursesPage() {
  return (
    <div className="page flex flex-col items-start gap-10">
      <PageIntro title={sq.courses.title} lead={sq.courses.lead} />
      <div className="w-full">
        <CourseList />
      </div>
      <ButtonLink href="/testi">{sq.home.startTest}</ButtonLink>
    </div>
  );
}
