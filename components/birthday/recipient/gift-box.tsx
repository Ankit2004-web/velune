export function GiftBox({
  open,
  reduced,
}: {
  open: boolean;
  reduced: boolean;
}) {
  return (
    <span
      className={`relative mx-auto block h-44 w-40 sm:h-52 sm:w-48 ${reduced || open ? "" : "velune-float"}`}
      aria-hidden="true"
    >
      <span className="absolute inset-x-8 bottom-1 h-8 rounded-full bg-[#E8558C]/30 blur-2xl" />
      {open ? (
        <span className="absolute inset-x-10 top-4 h-16 rounded-full bg-[#F1ECFC]/35 blur-2xl" />
      ) : null}
      <span
        className="gift-lid absolute inset-x-3 top-9 z-20 h-14 rounded-t-[18px] shadow-[0_10px_18px_-12px_rgba(232,85,140,0.9)]"
        data-open={open && !reduced ? "true" : "false"}
        style={{
          background: "linear-gradient(to bottom, color-mix(in srgb, var(--theme-primary, #E8558C) 62%, white), var(--theme-primary, #E8558C))",
          ...(open && reduced ? { transform: "translateY(-22px) rotateX(68deg)" } : {}),
        }}
      >
        <span className="absolute inset-x-0 top-0 h-2 rounded-t-[18px] bg-white/25" />
      </span>
      <svg
        viewBox="0 0 80 48"
        className={`absolute left-1/2 top-1 z-30 w-16 -translate-x-1/2 sm:w-[4.5rem] ${reduced ? "" : "transition-transform duration-700"} ${open ? "-translate-y-3" : ""}`}
      >
        <path d="M40 28 C28 28 14 18 14 10 C14 4 22 2 28 8 C32 12 36 20 40 28Z" fill="var(--theme-accent, #D7A23B)" />
        <path d="M40 28 C52 28 66 18 66 10 C66 4 58 2 52 8 C48 12 44 20 40 28Z" fill="color-mix(in srgb, var(--theme-accent, #D7A23B) 70%, white)" />
        <circle cx="40" cy="28" r="5" fill="var(--theme-accent, #D7A23B)" />
        <circle cx="40" cy="28" r="2" fill="#F8E7B8" />
      </svg>
      <span
        className="gift-ribbon absolute left-1/2 top-9 z-10 h-[8.5rem] w-3.5 -translate-x-1/2 sm:h-40"
        style={{ background: "linear-gradient(to bottom, color-mix(in srgb, var(--theme-accent, #D7A23B) 55%, white), var(--theme-accent, #D7A23B))" }}
        data-open={open && !reduced ? "true" : "false"}
      />
      <span
        className="absolute inset-x-2 bottom-2 top-[4.6rem] rounded-b-[22px] rounded-t-md shadow-[0_28px_40px_-24px_rgba(12,7,24,0.85)]"
        style={{ background: "linear-gradient(to bottom, var(--theme-secondary, #5B32C4), var(--theme-bg, #2B1559))" }}
      >
        <span
          className="absolute inset-y-0 left-1/2 w-3.5 -translate-x-1/2"
          style={{ background: "linear-gradient(to bottom, color-mix(in srgb, var(--theme-accent, #D7A23B) 55%, white), var(--theme-accent, #D7A23B))" }}
        />
        <span className="absolute inset-x-0 top-0 h-px bg-white/20" />
      </span>
    </span>
  );
}
