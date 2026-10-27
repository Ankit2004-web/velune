type Phase = "sealed" | "opening" | "open";

export function VelvetGift({
  phase,
  reduced,
  index,
}: {
  phase: Phase;
  reduced: boolean;
  index: number;
}) {
  const moving = phase === "opening" && !reduced;
  const settled = phase === "open" || (reduced && phase !== "sealed");
  const tilt = index % 2 === 0 ? "-1.6deg" : "1.8deg";
  const lift = index % 2 === 0 ? "-8px" : "-11px";
  const stars = index % 2 === 1;

  return (
    <div
      className={`gift-hover-lift relative mx-auto h-60 w-40 sm:h-72 sm:w-48 ${phase === "sealed" && !reduced ? "unwrap-float" : ""}`}
      style={{ ["--tilt" as string]: tilt, ["--lift" as string]: lift, animationDelay: `${index * 0.4}s` }}
      aria-hidden="true"
    >
      <span className="pointer-events-none absolute inset-x-4 top-8 h-24 rounded-full bg-[color-mix(in_srgb,var(--theme-primary,#F04D96)_32%,transparent)] blur-2xl" />
      <span className="absolute inset-x-6 bottom-2 h-4 rounded-full bg-black/40 blur-md" />
      {phase !== "sealed" ? (
        <span className={`absolute inset-x-8 top-16 h-16 rounded-full bg-[color-mix(in_srgb,var(--theme-accent,#F0C36A)_55%,white)] blur-xl ${reduced ? "opacity-80" : "unwrap-glow"}`} />
      ) : null}
      {phase !== "sealed" && !reduced
        ? [0, 1, 2, 3].map((spark) => (
            <span
              key={spark}
              className="unwrap-spark pointer-events-none absolute top-16 h-2 w-2 rounded-full bg-[#FFF4EE]"
              style={{ left: `${28 + spark * 14}%`, animationDelay: `${spark * 90}ms` }}
            />
          ))
        : null}

      <div className="absolute inset-x-3 bottom-3 top-16 [perspective:800px]">
        <div
          className="absolute inset-0 overflow-hidden rounded-b-[22px] rounded-t-[8px] shadow-[0_22px_28px_-16px_rgba(8,4,18,0.85)]"
          style={{
            background: stars
              ? "linear-gradient(165deg, color-mix(in srgb, var(--theme-secondary, #57236E) 36%, white), var(--theme-secondary, #57236E) 22%, color-mix(in srgb, var(--theme-bg, #180B2C) 72%, var(--theme-secondary, #35145D)))"
              : "linear-gradient(180deg, color-mix(in srgb, var(--theme-secondary, #57236E) 42%, white), var(--theme-secondary, #57236E) 16%, color-mix(in srgb, var(--theme-bg, #180B2C) 64%, var(--theme-secondary, #35145D)))",
          }}
        >
          <span
            className="absolute inset-0 opacity-40"
            style={{
              background: stars
                ? "radial-gradient(circle at 20% 30%, color-mix(in srgb, var(--theme-accent, #F0C36A) 70%, white) 0 1.5px, transparent 2px) 0 0 / 18px 18px"
                : "radial-gradient(circle at 30% 40%, color-mix(in srgb, var(--theme-primary, #F04D96) 55%, white) 0 1.5px, transparent 2.2px) 0 0 / 16px 16px",
            }}
          />
          <span className="absolute inset-x-0 top-0 h-2 bg-white/25" />
          <span
            className={`unwrap-ribbon absolute inset-y-0 w-4 ${moving ? "unwrap-ribbon-loose" : ""} ${settled ? "unwrap-ribbon-still" : ""}`}
            style={{
              background:
                "linear-gradient(90deg, color-mix(in srgb, var(--theme-accent, #F0C36A) 28%, white), var(--theme-accent, #F0C36A) 46%, color-mix(in srgb, var(--theme-accent, #F0C36A) 55%, #8a5a12))",
            }}
          />
          <span
            className="absolute inset-x-0 top-[42%] h-4 -translate-y-1/2"
            style={{
              background:
                "linear-gradient(180deg, color-mix(in srgb, var(--theme-accent, #F0C36A) 30%, white), var(--theme-accent, #F0C36A))",
            }}
          />
          <svg viewBox="0 0 24 24" className={`gift-charm absolute left-1/2 top-[52%] w-5 -translate-x-1/2 ${reduced ? "" : "gift-charm-sway"}`}>
            <path
              d="M12 20s-6-3.8-6-8.1C6 9 7.6 7.6 9.3 7.6c1 0 1.9.5 2.7 1.6.8-1.1 1.7-1.6 2.7-1.6C16.4 7.6 18 9 18 11.9 18 16.2 12 20 12 20z"
              fill={stars ? "var(--theme-accent, #F0C36A)" : "var(--theme-primary, #F04D96)"}
            />
          </svg>
        </div>

        <div
          className={`unwrap-lid absolute -inset-x-2 -top-11 z-20 h-14 rounded-t-[18px] rounded-b-[6px] shadow-[0_12px_16px_-12px_rgba(0,0,0,0.7)] ${moving ? "unwrap-lid-open" : ""} ${settled ? "unwrap-lid-still" : ""}`}
          style={{
            background:
              "linear-gradient(180deg, color-mix(in srgb, var(--theme-primary, #F04D96) 28%, white), var(--theme-primary, #F04D96) 62%, color-mix(in srgb, var(--theme-primary, #F04D96) 70%, #6b2048))",
          }}
        >
          <span className="absolute inset-x-2 top-0 h-2 rounded-t-[16px] bg-white/40" />
          <span
            className="absolute inset-y-0 left-1/2 w-4 -translate-x-1/2"
            style={{ background: "linear-gradient(90deg, #fff6dd, var(--theme-accent, #F0C36A), #c4923e)" }}
          />
          <svg viewBox="0 0 120 70" className={`absolute -top-9 left-1/2 w-24 -translate-x-1/2 sm:w-28 ${reduced ? "" : "unwrap-bow"}`}>
            <path d="M60 38 C42 38 16 22 16 12 C16 4 30 2 40 12 C48 20 54 32 60 38Z" fill="var(--theme-primary, #F04D96)" />
            <path d="M60 38 C78 38 104 22 104 12 C104 4 90 2 80 12 C72 20 66 32 60 38Z" fill="color-mix(in srgb, var(--theme-primary, #F04D96) 78%, white)" />
            <path d="M60 38 C50 48 44 58 40 66" fill="none" stroke="var(--theme-accent, #F0C36A)" strokeWidth="5" strokeLinecap="round" />
            <path d="M60 38 C70 48 76 58 80 66" fill="none" stroke="color-mix(in srgb, var(--theme-accent, #F0C36A) 75%, white)" strokeWidth="5" strokeLinecap="round" />
            <circle cx="60" cy="38" r="8" fill="var(--theme-accent, #F0C36A)" />
            <circle cx="60" cy="38" r="3.2" fill="#FFF4EE" />
          </svg>
        </div>
      </div>
    </div>
  );
}
