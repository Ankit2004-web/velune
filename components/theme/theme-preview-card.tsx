import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/cn";
import type { ThemePack } from "@/lib/validation/theme";

export function ThemePreviewCard({
  theme,
  href,
  selected = false,
  onSelect,
}: {
  theme: ThemePack;
  href?: string;
  selected?: boolean;
  onSelect?: () => void;
}) {
  const content = (
    <article
      className={cn(
        "overflow-hidden rounded-lg border bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md",
        selected ? "border-primary ring-2 ring-primary/20" : "border-[#E8E1F5]",
      )}
      data-selected={selected || undefined}
    >
      <div className="h-28" style={{ background: `linear-gradient(135deg, ${theme.palette.background}, ${theme.palette.primary})` }} />
      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-xl text-violet-900">{theme.name}</h3>
          <div className="flex gap-1">
            <Badge tone={theme.status === "ready" ? "ready" : "stub"}>{theme.status}</Badge>
            <Badge tone={theme.premium ? "premium" : "free"}>{theme.premium ? "Premium" : "Free"}</Badge>
          </div>
        </div>
        <p className="text-sm text-[#6B6280]">{theme.visualLanguage}</p>
        <div className="flex gap-1">
          {Object.values(theme.palette)
            .slice(0, 5)
            .map((color) => (
              <span key={color} className="h-5 w-5 rounded-full border border-white shadow" style={{ background: color }} />
            ))}
        </div>
      </div>
    </article>
  );

  if (onSelect) {
    return (
      <button type="button" onClick={onSelect} className="w-full text-left" data-testid={`theme-${theme.slug}`}>
        {content}
      </button>
    );
  }
  if (href) {
    return <Link href={href}>{content}</Link>;
  }
  return content;
}
