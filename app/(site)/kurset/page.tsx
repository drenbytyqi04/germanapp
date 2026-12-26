import type { Metadata } from "next";
import { CourseList } from "@/components/course-list";
import { PageIntro } from "@/components/page-intro";
import { ButtonLink } from "@/components/ui/button";
import { sq } from "@/messages/sq";

export const metadata: Metadata = { title: sq.courses.title, description: sq.courses.lead };

export default function CoursesPage() {
  return (
    <>
      <PageIntro title={sq.courses.title}>
        <p>{sq.courses.lead}</p>
        <ButtonLink href="/testi" variant="dark">
          {sq.home.startTest}
        </ButtonLink>
      </PageIntro>
      <div className="page py-14 lg:py-20">
        <CourseList />
      </div>
    </>
  );
}
