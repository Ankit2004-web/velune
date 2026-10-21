import { PageShell } from "@/components/layout/page-shell";
import { DesignSystemPlayground } from "@/components/design-system/playground";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState, ErrorState, SkeletonCard } from "@/components/ui/empty-state";
import { colors, radii, spacing } from "@/lib/tokens";

export default function DesignSystemPage() {
  return (
    <PageShell>
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose">Blueprint tokens</p>
      <h1 className="mt-2 font-display text-5xl text-violet-900">Design system</h1>
      <p className="mt-3 max-w-2xl text-[#5C5670]">
        One token set for joyful recipient scenes and functional creator/admin surfaces.
      </p>

      <section className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(colors).map(([name, value]) => (
          <Card key={name}>
            <div className="h-14 rounded-md" style={{ background: value }} />
            <p className="mt-3 text-sm font-semibold capitalize">{name}</p>
            <p className="font-mono text-xs text-[#6B6280]">{value}</p>
          </Card>
        ))}
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="font-display text-2xl text-violet-900">Type</h2>
          <p className="mt-3 font-display text-4xl">Fraunces display</p>
          <p className="mt-2 text-base">Inter body copy for comfortable reading.</p>
          <p className="mt-2 font-mono text-sm">JetBrains Mono for APIs and tokens.</p>
        </Card>
        <Card>
          <h2 className="font-display text-2xl text-violet-900">Shape and space</h2>
          <p className="mt-3 text-sm text-[#6B6280]">Radii {Object.values(radii).join(" / ")} · spacing {spacing.join(", ")}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge>Free</Badge>
            <Badge tone="premium">Premium</Badge>
            <Badge tone="ready">Ready</Badge>
            <Badge tone="stub">Stub</Badge>
            <Badge tone="phase">Phase 0</Badge>
          </div>
        </Card>
      </section>

      <section className="mt-10">
        <h2 className="mb-4 font-display text-3xl text-violet-900">Primitives</h2>
        <Card>
          <DesignSystemPlayground />
        </Card>
      </section>

      <section className="mt-10 grid gap-4 md:grid-cols-3">
        <EmptyState
          title="No birthdays yet"
          body="Create a surprise to see drafts here."
          actionLabel="Create surprise"
          actionHref="/create"
        />
        <ErrorState />
        <SkeletonCard />
      </section>
    </PageShell>
  );
}
