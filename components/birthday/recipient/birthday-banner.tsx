export function BirthdayBanner({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none z-[1] w-[min(100%,32rem)] ${className}`} aria-hidden="true">
      <svg viewBox="0 0 680 128" className="h-auto w-full overflow-visible">
        <path d="M18 46 L46 34 L46 96 L10 112 Z" fill="var(--theme-accent)" />
        <path d="M662 46 L634 34 L634 96 L670 112 Z" fill="var(--theme-accent)" />
        <path d="M46 40 C 190 8, 490 8, 634 40 L 634 92 C 490 60, 190 60, 46 92 Z" fill="var(--theme-primary)" />
        <path d="M46 40 C 190 14, 490 14, 634 40" fill="none" stroke="var(--theme-accent)" strokeWidth="4" />
        <path d="M46 92 C 190 60, 490 60, 634 92" fill="none" stroke="color-mix(in srgb, var(--theme-bg) 35%, black)" strokeWidth="2" opacity="0.35" />
        <text
          x="340"
          y="74"
          textAnchor="middle"
          fill="var(--theme-text)"
          fontFamily="Fraunces, Georgia, serif"
          fontSize="40"
          fontStyle="italic"
        >
          Happy Birthday
        </text>
      </svg>
    </div>
  );
}
