import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { PageIntro } from "@/components/page-intro";
import { RegistrationForm } from "@/components/registration/registration-form";
import { DraftNote } from "@/components/todo";
import { registrationIsOpen } from "@/lib/registration";
import { isLive } from "@/lib/stage";
import { sq } from "@/messages/sq";

export const metadata: Metadata = { title: sq.registration.title, description: sq.registration.lead };

export default async function RegistrationPage() {
  await connection();
  const open = registrationIsOpen();
  if (!open && isLive) notFound();

  return (
    <>
      <PageIntro title={sq.registration.title}>
        <p>{sq.registration.lead}</p>
      </PageIntro>
      <div className="page py-14 lg:py-20">
        <div className="max-w-2xl">{open ? <RegistrationForm /> : <DraftNote>{sq.registration.closed}</DraftNote>}</div>
      </div>
    </>
  );
}
