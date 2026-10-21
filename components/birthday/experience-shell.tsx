import type { ReactNode } from "react";
import type { ThemePack } from "@/lib/validation/theme";
import { themeCssVars } from "@/lib/validation/theme";

export function ExperienceShell({
  theme,
  title,
  children,
}: {
  theme: ThemePack;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      className="min-h-[70vh] rounded-lg p-6 text-center shadow-lg"
      style={{
        ...themeCssVars(theme.palette),
        background: "var(--theme-bg)",
        color: "var(--theme-text)",
      }}
    >
      <p className="text-xs uppercase tracking-[0.25em] opacity-80">{theme.name}</p>
      <h1 className="mt-3 font-display text-4xl">{title}</h1>
      <div className="mt-8">{children}</div>
    </section>
  );
}
