import { cn } from "@/lib/cn";
import type { CakeConfig } from "@/lib/validation/cake";

export function CakeVisual({
  cake,
  lit = true,
  sliced = false,
  className,
}: {
  cake: CakeConfig;
  lit?: boolean;
  sliced?: boolean;
  className?: string;
}) {
  const shapeClass =
    cake.shape === "heart"
      ? "rounded-[40%_40%_46%_46%] rotate-[-4deg]"
      : cake.shape === "square"
        ? "rounded-md"
        : "rounded-full";

  return (
    <div className={cn("relative mx-auto flex h-48 w-44 items-end justify-center", className)} aria-hidden>
      {Array.from({ length: Math.max(1, cake.candleCount) }).map((_, index) => (
        <div
          key={index}
          className="absolute z-10"
          style={{ left: `${36 + index * 14}px`, top: cake.tiers > 1 ? "8px" : "28px" }}
        >
          <div className="mx-auto h-7 w-1.5 rounded-pill bg-[#F8E7C6]" />
          {lit ? <div className="mx-auto -mt-2 h-3 w-2 rounded-full bg-amber shadow-[0_0_10px_#C98A1E]" /> : null}
        </div>
      ))}
      <div className={cn("relative w-36 transition", sliced && "translate-x-2")}>
        {Array.from({ length: cake.tiers }).map((_, index) => (
          <div
            key={index}
            className={cn("relative mx-auto mb-[-8px] border-4 border-white/30 shadow-lg", shapeClass)}
            style={{
              width: `${120 - index * 16}px`,
              height: "54px",
              background: `linear-gradient(180deg, ${cake.frostingColor}, ${cake.accentColor})`,
              zIndex: cake.tiers - index,
            }}
          >
            {cake.drip ? <div className="absolute inset-x-3 top-0 h-3 rounded-b-full bg-white/30" /> : null}
            {cake.sprinkles ? (
              <div className="absolute inset-3 rounded-full bg-[radial-gradient(circle,_#fff_1px,_transparent_1px)] bg-[length:8px_8px] opacity-70" />
            ) : null}
          </div>
        ))}
        <p className="absolute inset-x-0 bottom-3 text-center text-[10px] font-bold text-white drop-shadow">
          {cake.message}
        </p>
      </div>
    </div>
  );
}
