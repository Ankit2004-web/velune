import { PageShell } from "@/components/layout/page-shell";
import { PageIntro } from "@/components/marketing/page-intro";
import { ThemePreviewCard } from "@/components/theme/theme-preview-card";
import { listThemes } from "@/config/themes/registry";

export default function ThemesPage() {
  const themes = listThemes();

  return (
    <PageShell tone="night">
      <PageIntro
        eyebrow="The nights"
        title="Theme gallery"
        body="Each theme is a small world, with its own light and mood. Premium themes need a paid plan before you publish."
        tone="night"
      />
      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {themes.map((theme, index) => (
          <ThemePreviewCard key={theme.id} theme={theme} href="/create?step=theme" featured={index === 0} />
        ))}
      </div>
    </PageShell>
  );
}
