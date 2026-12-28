"use client";

import { useActionState } from "react";
import { signIn } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { Field, fieldClass } from "@/components/ui/field";
import { sq } from "@/messages/sq";

const t = sq.admin.login;

export function LoginForm() {
  const [error, action, pending] = useActionState(signIn, null);
  return (
    <form action={action} className="flex flex-col gap-5 rounded-3xl bg-white p-6 sm:p-8">
      <Field id="email" label={t.email}>
        <input id="email" name="email" type="email" autoComplete="username" required className={fieldClass} />
      </Field>
      <Field id="password" label={t.password}>
        <input id="password" name="password" type="password" autoComplete="current-password" required className={fieldClass} />
      </Field>
      <p role="alert" className="font-semibold text-red empty:hidden">
        {error}
      </p>
      <Button type="submit" variant="dark" disabled={pending}>
        {pending ? t.sending : t.send}
      </Button>
    </form>
  );
}
