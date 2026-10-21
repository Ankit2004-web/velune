const petals = [
  { left: "7%", top: "30%", delay: "0s", duration: "9s" },
  { left: "14%", top: "68%", delay: "1.4s", duration: "11s" },
  { left: "84%", top: "26%", delay: "0.6s", duration: "8.5s" },
  { left: "90%", top: "64%", delay: "1.8s", duration: "10s" },
];

export function UnwrapAtmosphere({ reduced }: { reduced: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 42%, color-mix(in srgb, var(--theme-primary, #E8558C) 32%, transparent), transparent 46%), linear-gradient(180deg, color-mix(in srgb, var(--theme-secondary, #5B32C4) 48%, #120818) 0%, var(--theme-bg, #160a30) 62%, #100719 100%)",
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_48%,rgba(8,4,18,0.45)_100%)]" />
      <span className={`absolute left-[16%] top-[18%] hidden h-10 w-6 rounded-sm bg-gradient-to-b from-[#fff6e4] to-[#e7c98a] md:block ${reduced ? "" : "unwrap-lantern"}`}>
        <span className="absolute -top-2 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#fff1c4]" />
      </span>
      <span className={`absolute right-[14%] top-[22%] hidden h-10 w-6 rounded-sm bg-gradient-to-b from-[#fff6e4] to-[#e7c98a] lg:block ${reduced ? "" : "unwrap-lantern"}`} />
      {petals.map((petal) => (
        <span
          key={`${petal.left}-${petal.top}`}
          className={`absolute hidden h-3 w-2 rounded-full bg-[#f3a0c2]/80 md:block ${reduced ? "" : "unwrap-petal"}`}
          style={{ left: petal.left, top: petal.top, animationDelay: petal.delay, animationDuration: petal.duration }}
        />
      ))}
      <span className="absolute bottom-0 left-1/2 h-16 w-[70%] -translate-x-1/2 rounded-full bg-[color-mix(in_srgb,var(--theme-primary,#E8558C)_28%,transparent)] blur-2xl" />
    </div>
  );
}
