import Link from "next/link";
import { cn } from "@/lib/cn";
import type { ThemePack } from "@/lib/validation/theme";

export function ThemePreviewCard({
  theme,
  href,
  selected = false,
  featured = false,
  onSelect,
}: {
  theme: ThemePack;
  href?: string;
  selected?: boolean;
  featured?: boolean;
  onSelect?: () => void;
}) {
  const swatches = [theme.palette.primary, theme.palette.secondary, theme.palette.accent, theme.palette.surface];
  const content = (
    <article
      className={cn(
        "relative flex h-full min-h-72 flex-col justify-end overflow-hidden rounded-[28px] border p-6 transition duration-300 motion-safe:group-hover:-translate-y-1",
        featured && "min-h-96",
        selected ? "border-white/80" : "border-white/10",
      )}
      style={{
        backgroundColor: theme.palette.background,
        color: theme.palette.text,
        boxShadow: selected ? `0 0 0 2px ${theme.palette.primary}` : "0 24px 50px -36px rgba(16,9,31,0.65)",
      }}
      data-selected={selected || undefined}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 78% 12%, ${theme.palette.primary}66, transparent 34%), radial-gradient(circle at 12% 88%, ${theme.palette.secondary}40, transparent 42%)`,
        }}
      />
      <span
        className="pointer-events-none absolute right-7 top-7 h-16 w-16 rounded-full"
        style={{
          background: `radial-gradient(circle at 35% 35%, ${theme.palette.surface}, ${theme.palette.primary} 72%)`,
          boxShadow: `0 18px 40px -18px ${theme.palette.primary}`,
        }}
      />
      <div className="relative">
        <p className="text-xs tracking-[0.18em]" style={{ color: theme.palette.primary }}>
          {selected ? "Selected" : theme.premium ? "Premium" : theme.status === "ready" ? "Included" : theme.status}
        </p>
        <h3 className={cn("mt-2 font-display leading-none", featured ? "text-5xl" : "text-3xl")}>{theme.name}</h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed" style={{ color: theme.palette.muted }}>
          {theme.visualLanguage}
        </p>
        <div className="mt-6 flex h-2 w-28 overflow-hidden rounded-full" aria-hidden="true">
          {swatches.map((color) => (
            <span key={color} className="h-full flex-1" style={{ background: color }} />
          ))}
        </div>
      </div>
    </article>
  );

  const shell = cn(
    "group block h-full rounded-[28px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F64F91] focus-visible:ring-offset-2 focus-visible:ring-offset-[#10091F]",
    featured && "md:col-span-2",
  );

  if (onSelect) {
    return (
      <button type="button" onClick={onSelect} className={cn(shell, "w-full")} data-testid={`theme-${theme.slug}`} aria-pressed={selected}>
        {content}
      </button>
    );
  }
  if (href) {
    return (
      <Link href={href} className={shell}>
        {content}
      </Link>
    );
  }
  return content;
}
