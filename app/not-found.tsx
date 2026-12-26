import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { sq } from "@/messages/sq";

export const metadata: Metadata = { title: sq.notFound.title };

export default function NotFound() {
  return (
    <div className="bg-gold">
    <main className="page flex min-h-dvh flex-col items-start justify-center gap-6 py-12">
      <h1 className="display text-6xl sm:text-8xl">{sq.notFound.title}</h1>
      <p className="text-lg">{sq.notFound.text}</p>
      <ButtonLink href="/" variant="dark">{sq.notFound.backHome}</ButtonLink>
    </main>
    </div>
  );
}
