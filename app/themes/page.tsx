import { PageShell } from "@/components/layout/page-shell";
import { ThemePreviewCard } from "@/components/theme/theme-preview-card";
import { listThemes } from "@/config/themes/registry";

export default function ThemesPage() {
  const themes = listThemes();

  return (
    <PageShell>
      <h1 className="font-display text-5xl text-violet-900">Theme gallery</h1>
      <p className="mt-3 max-w-2xl text-[#5C5670]">
        Themes are JSON design packs. All fifteen catalog themes are ready and data-driven. Premium packs still
        require a paid plan to publish.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {themes.map((theme) => (
          <ThemePreviewCard key={theme.id} theme={theme} href="/create?step=theme" />
        ))}
      </div>
    </PageShell>
  );
}
