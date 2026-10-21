import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";

export function AdminSignIn() {
  return (
    <PageShell>
      <h1 className="font-display text-4xl text-violet-900">Admin</h1>
      <p className="mt-3 text-[#5C5670]">Admin access required. Sign in with the configured admin email.</p>
      <Link href="/login" className="mt-4 inline-block font-semibold text-primary">
        Sign in
      </Link>
    </PageShell>
  );
}
