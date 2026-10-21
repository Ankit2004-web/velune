import type { CakeCatalogItem } from "@/lib/validation/cake";
import { Card } from "@/components/ui/card";

export function CakeCard({ cake }: { cake: CakeCatalogItem }) {
  return (
    <Card>
      <div
        className="mb-3 h-20 rounded-md"
        style={{
          background: `linear-gradient(180deg, ${cake.defaultConfig.frostingColor}, ${cake.defaultConfig.accentColor})`,
        }}
      />
      <h3 className="font-semibold text-violet-900">{cake.name}</h3>
      <p className="mt-1 text-sm text-[#6B6280]">{cake.description}</p>
    </Card>
  );
}
