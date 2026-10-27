const hearts = [
  { left: "8%", top: "22%", delay: "0s", duration: "9s", dense: false },
  { left: "90%", top: "18%", delay: "1.2s", duration: "11s", dense: false },
  { left: "6%", top: "70%", delay: "0.8s", duration: "10s", dense: true },
  { left: "92%", top: "66%", delay: "2s", duration: "8s", dense: true },
];

const stars = [
  { left: "16%", top: "14%", delay: "0.2s", duration: "5.5s" },
  { left: "78%", top: "12%", delay: "1.4s", duration: "6.4s" },
  { left: "12%", top: "48%", delay: "2.1s", duration: "7s" },
  { left: "86%", top: "42%", delay: "0.6s", duration: "5.8s" },
  { left: "22%", top: "84%", delay: "1.8s", duration: "6.8s" },
  { left: "74%", top: "88%", delay: "2.6s", duration: "7.2s" },
];

export function UnwrapAtmosphere({ reduced }: { reduced: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]" aria-hidden="true">
      <div className="absolute inset-0 bg-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,8,23,0)_52%,rgba(16,8,23,0.38)_100%)]" />
      <span className="absolute -left-6 top-24 hidden h-24 w-16 rotate-[-8deg] rounded-2xl border border-[color-mix(in_srgb,var(--theme-accent,#F0C36A)_35%,transparent)] opacity-30 sm:block" />
      <span className="absolute -right-6 top-28 hidden h-24 w-16 rotate-[10deg] rounded-2xl border border-[color-mix(in_srgb,var(--theme-primary,#F04D96)_35%,transparent)] opacity-30 sm:block" />
      <svg viewBox="0 0 100 40" className="absolute left-0 top-0 hidden h-24 w-24 opacity-40 sm:block">
        <path d="M8 6 C 28 10, 18 28, 40 34" fill="none" stroke="var(--theme-accent, #F0C36A)" strokeWidth="0.6" />
      </svg>
      <svg viewBox="0 0 100 40" className="absolute bottom-4 right-0 hidden h-24 w-24 opacity-40 sm:block">
        <path d="M92 34 C 70 30, 82 12, 58 6" fill="none" stroke="var(--theme-primary, #F04D96)" strokeWidth="0.6" />
      </svg>
      {hearts.map((heart) => (
        <svg
          key={`${heart.left}-${heart.top}`}
          viewBox="0 0 24 24"
          className={`absolute h-4 w-4 text-[var(--theme-primary,#F04D96)] ${heart.dense ? "hidden sm:block" : ""} ${reduced ? "opacity-40" : "unwrap-float"}`}
          style={{ left: heart.left, top: heart.top, animationDelay: heart.delay, animationDuration: heart.duration }}
        >
          <path d="M12 20s-6-3.6-6-8C6 9.2 7.5 8 9.2 8c1 0 1.8.5 2.8 1.5C13 8.5 13.8 8 14.8 8 16.5 8 18 9.2 18 12c0 4.4-6 8-6 8z" fill="currentColor" opacity="0.45" />
        </svg>
      ))}
      {stars.map((star) => (
        <span
          key={`${star.left}-${star.top}`}
          className={`absolute h-1.5 w-1.5 rotate-45 bg-[var(--theme-accent,#F0C36A)] ${reduced ? "opacity-50" : "sealed-twinkle"}`}
          style={{ left: star.left, top: star.top, animationDelay: star.delay, animationDuration: star.duration }}
        />
      ))}
      <span className={`absolute bottom-[18%] left-[12%] h-2 w-3 rounded-full bg-[#FFB0D0]/70 ${reduced ? "" : "unwrap-petal"}`} />
      <span className={`absolute bottom-[12%] right-[14%] hidden h-2 w-3 rounded-full bg-[#FFB0D0]/60 sm:block ${reduced ? "" : "unwrap-petal"}`} />
      <span className={`absolute bottom-[8%] left-1/2 h-14 w-[68%] -translate-x-1/2 rounded-full bg-[color-mix(in_srgb,var(--theme-primary,#F04D96)_24%,transparent)] blur-2xl ${reduced ? "" : "unwrap-floor"}`} />
    </div>
  );
}
