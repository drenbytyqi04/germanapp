"use client";

import { Button } from "@/components/ui/button";
import { sq } from "@/messages/sq";

export default function QuestionError() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col items-start justify-center gap-6 px-5">
      <h1 className="display text-5xl">{sq.question.errorTitle}</h1>
      <p>{sq.question.errorText}</p>
      <Button onClick={() => window.location.reload()}>{sq.question.retry}</Button>
    </main>
  );
}
