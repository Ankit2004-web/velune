export function DessertTable({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 840 220" style={{ aspectRatio: "840 / 220" }} className={`pointer-events-none block h-auto overflow-visible ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id="dessert-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="color-mix(in srgb, var(--theme-accent) 12%, white)" />
          <stop offset="100%" stopColor="color-mix(in srgb, var(--theme-surface) 22%, white)" />
        </linearGradient>
        <linearGradient id="dessert-edge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="color-mix(in srgb, var(--theme-accent) 58%, white)" />
          <stop offset="100%" stopColor="color-mix(in srgb, var(--theme-accent) 40%, black)" />
        </linearGradient>
        <linearGradient id="dessert-cloth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="color-mix(in srgb, var(--theme-primary) 36%, white)" />
          <stop offset="100%" stopColor="color-mix(in srgb, var(--theme-primary) 55%, var(--theme-bg))" />
        </linearGradient>
        <linearGradient id="dessert-leg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="color-mix(in srgb, var(--theme-bg) 75%, black)" />
          <stop offset="45%" stopColor="color-mix(in srgb, var(--theme-surface) 40%, var(--theme-accent))" />
          <stop offset="100%" stopColor="color-mix(in srgb, var(--theme-bg) 82%, black)" />
        </linearGradient>
        <radialGradient id="dessert-board" cx="42%" cy="35%" r="70%">
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="color-mix(in srgb, var(--theme-accent) 16%, white)" />
        </radialGradient>
      </defs>

      <ellipse cx="420" cy="206" rx="250" ry="8" fill="color-mix(in srgb, var(--theme-bg) 50%, black)" opacity="0.26" />

      <path d="M156 128 L182 128 L190 192 Q168 200 146 192 Z" fill="url(#dessert-leg)" />
      <path d="M658 128 L684 128 L692 192 Q670 200 648 192 Z" fill="url(#dessert-leg)" />
      <ellipse cx="168" cy="194" rx="28" ry="6" fill="color-mix(in srgb, var(--theme-bg) 65%, black)" />
      <ellipse cx="672" cy="194" rx="28" ry="6" fill="color-mix(in srgb, var(--theme-bg) 65%, black)" />
      <ellipse cx="168" cy="192" rx="24" ry="4" fill="url(#dessert-edge)" />
      <ellipse cx="672" cy="192" rx="24" ry="4" fill="url(#dessert-edge)" />

      <path
        d="M78 96 C 130 138, 190 122, 246 144 C 302 166, 330 134, 392 152 C 454 170, 490 132, 552 152 C 614 172, 646 142, 700 146 C 754 150, 770 124, 770 100 L 762 88 H 78 Z"
        fill="url(#dessert-cloth)"
      />

      <path d="M52 78 H788 L770 112 Q420 136 70 112 Z" fill="url(#dessert-edge)" />
      <path d="M96 92 H744" fill="none" stroke="color-mix(in srgb, white 72%, var(--theme-accent))" strokeWidth="1.5" opacity="0.6" />
      <ellipse cx="420" cy="78" rx="366" ry="26" fill="color-mix(in srgb, var(--theme-surface) 24%, white)" />
      <ellipse cx="420" cy="70" rx="352" ry="20" fill="url(#dessert-top)" />
      <ellipse cx="286" cy="64" rx="78" ry="6" fill="white" opacity="0.32" />

      <ellipse cx="420" cy="62" rx="248" ry="18" fill="color-mix(in srgb, var(--theme-accent) 42%, black)" />
      <ellipse cx="420" cy="56" rx="248" ry="15" fill="url(#dessert-edge)" />
      <ellipse cx="420" cy="48" rx="224" ry="12" fill="url(#dessert-board)" />
      <ellipse cx="348" cy="44" rx="48" ry="4" fill="white" opacity="0.55" />
    </svg>
  );
}
