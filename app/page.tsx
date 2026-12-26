import { sq } from "@/messages/sq";

/** Placeholder until the public pages arrive in Phase 1. */
export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center gap-6 px-5 py-12">
      <p className="font-heading text-lg font-bold">{sq.site.name}</p>
      <h1 className="text-3xl leading-tight sm:text-5xl">{sq.home.title}</h1>
      <p className="text-muted">{sq.home.status}</p>
    </main>
  );
}
