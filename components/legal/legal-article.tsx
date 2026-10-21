import type { ReactNode } from "react";
import { PageShell } from "@/components/layout/page-shell";

export function LegalArticle({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <PageShell>
      <article className="prose-legal mx-auto max-w-3xl">
        <h1 className="font-display text-4xl text-violet-900">{title}</h1>
        <p className="mt-2 text-sm text-[#6B6280]">Last updated {updated}</p>
        <div className="mt-6 space-y-4 text-[#5C5670] leading-7">{children}</div>
      </article>
    </PageShell>
  );
}
