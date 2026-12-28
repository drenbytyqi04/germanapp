import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import { Mark } from "@/components/brand";
import { adminClient } from "@/lib/admin";
import { sq } from "@/messages/sq";

export const metadata: Metadata = { title: sq.admin.login.title };

export default async function LoginPage() {
  if (await adminClient()) redirect("/admin/kerkesat");
  return (
    <main className="flex min-h-dvh items-center bg-gold px-5 py-12">
      <div className="mx-auto flex w-full max-w-md flex-col gap-8">
        <Link href="/" aria-label={sq.site.name} className="self-start">
          <Mark className="size-14" />
        </Link>
        <h1 className="display text-6xl">{sq.admin.login.title}</h1>
        <LoginForm />
      </div>
    </main>
  );
}
