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
  const tilt = index % 2 === 0 ? "-2.2deg" : "2.4deg";
  const lift = index % 3 === 0 ? "-12px" : "-8px";

  return (
    <div
      className={`relative mx-auto h-56 w-36 sm:h-64 sm:w-44 ${phase === "sealed" && !reduced ? "unwrap-float" : ""}`}
      style={{ ["--tilt" as string]: tilt, ["--lift" as string]: lift, animationDelay: `${index * 0.45}s` }}
      aria-hidden="true"
    >
      <span className="absolute inset-x-6 bottom-1 h-4 rounded-full bg-black/45 blur-md" />
      {phase !== "sealed" ? (
        <span className={`absolute inset-x-7 top-10 h-14 rounded-full bg-[#fff1c4]/55 blur-xl ${reduced ? "" : "unwrap-glow"}`} />
      ) : null}
      <div className="absolute inset-x-1 bottom-1 top-24 [perspective:640px]">
        <div
          className="absolute inset-0 overflow-hidden rounded-b-[20px] rounded-t-md shadow-[0_24px_32px_-18px_rgba(8,4,18,0.9)]"
          style={{
            background:
              "linear-gradient(180deg, color-mix(in srgb, var(--theme-secondary, #5B32C4) 42%, white) 0%, var(--theme-secondary, #5B32C4) 18%, var(--theme-bg, #2B1559) 100%)",
          }}
        >
          <span
            className={`unwrap-ribbon absolute inset-y-0 w-3.5 ${moving ? "unwrap-ribbon-loose" : ""} ${settled ? "unwrap-ribbon-still" : ""}`}
            style={{
              background:
                "linear-gradient(180deg, color-mix(in srgb, var(--theme-accent, #D7A23B) 35%, white), var(--theme-accent, #D7A23B))",
            }}
          />
          <span
            className="absolute inset-x-0 top-[46%] h-3.5 -translate-y-1/2"
            style={{
              background:
                "linear-gradient(90deg, color-mix(in srgb, var(--theme-accent, #D7A23B) 35%, white), var(--theme-accent, #D7A23B))",
            }}
          />
          <span className="absolute inset-x-0 top-0 h-2 bg-white/20" />
        </div>
        <div
          className={`unwrap-lid absolute -inset-x-1 -top-10 z-20 h-14 rounded-t-[16px] shadow-[0_10px_16px_-12px_rgba(0,0,0,0.65)] ${moving ? "unwrap-lid-open" : ""} ${settled ? "unwrap-lid-still" : ""}`}
          style={{
            background:
              "linear-gradient(180deg, color-mix(in srgb, var(--theme-primary, #E8558C) 38%, white), var(--theme-primary, #E8558C))",
          }}
        >
          <span className="absolute inset-x-0 top-0 h-2 rounded-t-[16px] bg-white/35" />
          <span className="absolute inset-y-0 left-1/2 w-3.5 -translate-x-1/2" style={{ background: "var(--theme-accent, #D7A23B)" }} />
          <svg viewBox="0 0 80 48" className="absolute -top-7 left-1/2 w-16 -translate-x-1/2 sm:w-[4.6rem]">
            <path d="M40 30 C28 30 12 18 12 10 C12 3 22 1 29 8 C33 13 36 22 40 30Z" fill="var(--theme-accent, #D7A23B)" />
            <path d="M40 30 C52 30 68 18 68 10 C68 3 58 1 51 8 C47 13 44 22 40 30Z" fill="color-mix(in srgb, var(--theme-accent, #D7A23B) 72%, white)" />
            <path d="M40 30 C34 36 30 42 28 46" fill="none" stroke="var(--theme-accent, #D7A23B)" strokeWidth="3" strokeLinecap="round" />
            <path d="M40 30 C46 36 50 42 52 46" fill="none" stroke="color-mix(in srgb, var(--theme-accent, #D7A23B) 72%, white)" strokeWidth="3" strokeLinecap="round" />
            <circle cx="40" cy="30" r="5.5" fill="var(--theme-accent, #D7A23B)" />
            <circle cx="40" cy="30" r="2.2" fill="#fff6d4" />
          </svg>
        </div>
      </div>
    </div>
  );
}
