import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { sq } from "@/messages/sq";

export const metadata: Metadata = { title: sq.notFound.title };

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col items-start justify-center gap-6 px-5 py-12">
      <h1 className="text-3xl leading-tight sm:text-5xl">{sq.notFound.title}</h1>
      <p className="text-muted">{sq.notFound.text}</p>
      <ButtonLink href="/">{sq.notFound.backHome}</ButtonLink>
    </main>
  );
}
