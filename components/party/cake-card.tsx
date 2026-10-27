import { cn } from "@/lib/cn";
import type { CakeCatalogItem } from "@/lib/validation/cake";

export function CakeCard({ cake, selected = false }: { cake: CakeCatalogItem; selected?: boolean }) {
  return (
    <article
      className={cn(
        "h-full overflow-hidden rounded-[24px] border bg-white text-left",
        selected ? "border-[#F64F91]" : "border-[#E4D8F2]",
      )}
    >
      <div className="aspect-square bg-[#10091F]">
        <img src={cake.image} alt={cake.alt} className="h-full w-full object-cover" />
      </div>
      <div className="p-4">
        <p className="text-xs tracking-[0.16em] text-[#8B63C7]">{cake.origin}</p>
        <h3 className="mt-1 font-display text-2xl leading-tight text-[#10091F]">{cake.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#6B6280]">{selected ? "In the gift" : "Choose"}</p>
      </div>
    </article>
  );
}
