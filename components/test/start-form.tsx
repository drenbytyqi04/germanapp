"use client";

import { useActionState } from "react";
import { startTest } from "@/app/testi/actions";
import { Button } from "@/components/ui/button";
import { sq } from "@/messages/sq";
import { OptionCard } from "./option-card";

export function StartForm() {
  const [error, action, pending] = useActionState(startTest, null);
  return (
    <form action={action} className="flex flex-col gap-10">
      <Choices legend={sq.test.selfLevel} name="selfLevel" options={sq.test.selfLevels} />
      <Choices legend={sq.test.goal} name="goal" options={sq.test.goals} />
      <div className="flex flex-col items-start gap-3">
        <p role="alert" className="text-red empty:hidden">
          {error}
        </p>
        <Button type="submit" disabled={pending} className="w-full sm:w-auto">
          {sq.test.start}
        </Button>
        <p className="text-sm text-muted">{sq.test.storage}</p>
      </div>
    </form>
  );
}

function Choices({ legend, name, options }: { legend: string; name: string; options: Record<string, string> }) {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-4 font-heading text-2xl font-bold">{legend}</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {Object.entries(options).map(([value, label]) => (
          <OptionCard key={value} name={name} value={value} label={label} />
        ))}
      </div>
    </fieldset>
  );
}
