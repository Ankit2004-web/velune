import type { ReactNode } from "react";

export function ArrivalGate({
  eyebrow,
  title,
  body,
  children,
}: {
  eyebrow: string;
  title: string;
  body: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative mx-auto flex min-h-[calc(100dvh-2rem)] w-full max-w-lg items-center">
      <div className="studio-glow pointer-events-none absolute inset-x-10 top-16 h-40 rounded-full bg-[radial-gradient(circle,rgba(232,85,140,0.45),transparent_70%)]" />
      <div className="studio-rise relative w-full overflow-hidden rounded-[28px] border border-white/60 bg-white/95 p-8 text-center shadow-[0_30px_80px_-36px_rgba(0,0,0,0.7)]">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-rose">{eyebrow}</p>
        <h1 className="mt-3 font-display text-4xl leading-tight text-violet-900">{title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-[#5C5670]">{body}</p>
        {children ? <div className="mt-6">{children}</div> : null}
      </div>
    </section>
  );
}
