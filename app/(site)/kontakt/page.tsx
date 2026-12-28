import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/page-intro";
import { Todo } from "@/components/todo";
import { school } from "@/content/school";
import { isLive } from "@/lib/stage";
import { whatsappLink } from "@/lib/whatsapp";
import { sq } from "@/messages/sq";

export const metadata: Metadata = { title: sq.contact.title, description: sq.contact.lead };

const linkClass = "inline-flex min-h-11 items-center font-semibold text-red underline underline-offset-4";

export default function ContactPage() {
  const { contact, social } = school;
  if (!contact && isLive) notFound();
  return (
    <>
      <PageIntro title={sq.contact.title}>
        <p>{sq.contact.lead}</p>
      </PageIntro>
      <div className="page flex flex-col gap-10 py-14 lg:py-20">
      {contact ? (
        <dl className="flex flex-col gap-6 text-xl">
          <div>
            <dt className="text-muted">{sq.contact.whatsapp}</dt>
            <dd>
              <a className={linkClass} href={whatsappLink(contact.whatsapp)}>
                {contact.whatsapp}
              </a>
            </dd>
          </div>
          {contact.email && (
            <div>
              <dt className="text-muted">{sq.contact.email}</dt>
              <dd>
                <a className={linkClass} href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              </dd>
            </div>
          )}
          {contact.address && (
            <div>
              <dt className="text-muted">{sq.contact.address}</dt>
              <dd>{contact.address}</dd>
            </div>
          )}
        </dl>
      ) : (
        <Todo what={sq.contact.whatsapp} />
      )}
      {!contact?.email && <Todo what={sq.contact.email} />}
      {!contact?.address && <Todo what={sq.contact.address} />}
      {social && (
        <section className="flex flex-col gap-2">
          <h2 className="text-3xl">{sq.contact.social}</h2>
          <div className="flex gap-6">
            <a className={linkClass} href={social.instagram}>
              Instagram
            </a>
            <a className={linkClass} href={social.tiktok}>
              TikTok
            </a>
          </div>
        </section>
      )}
      </div>
    </>
  );
}
