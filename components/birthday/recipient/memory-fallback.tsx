export function MemoryFallback({ variant = 0, idPrefix = "card" }: { variant?: number; idPrefix?: string }) {
  const warm = variant % 2 === 0;
  const skyId = `memory-sky-${idPrefix}-${variant}`;
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={warm ? "#5B32C4" : "#2B1559"} />
          <stop offset="48%" stopColor={warm ? "#c45b8a" : "#6a3d88"} />
          <stop offset="100%" stopColor={warm ? "#f3a06a" : "#e07a9a"} />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill={`url(#${skyId})`} />
      <circle cx={warm ? 470 : 180} cy="92" r="36" fill="#fff1c8" opacity="0.9" />
      <path d="M0 250 C 90 210, 160 280, 250 240 C 360 190, 430 270, 520 230 C 580 200, 620 240, 640 220 L640 400 L0 400 Z" fill="#241043" opacity="0.55" />
      <path d="M0 290 C 120 260, 200 320, 320 286 C 450 248, 540 310, 640 276 L640 400 L0 400 Z" fill="#140826" />
      <ellipse cx="320" cy="318" rx="180" ry="18" fill="#E8558C" opacity="0.18" />
      {warm ? (
        <path d="M250 300 L390 300 L376 338 L264 338 Z" fill="#7a3058" />
      ) : (
        <path d="M300 250 C 330 280, 360 300, 400 320" fill="none" stroke="#f8e7b0" strokeWidth="3" opacity="0.7" />
      )}
      <circle cx="150" cy="250" r="16" fill="#E8558C" />
      <circle cx="168" cy="246" r="14" fill="#f7b7cf" />
      <circle cx="490" cy="236" r="12" fill="#fff0f6" />
      <circle cx="506" cy="242" r="11" fill="#E8558C" />
    </svg>
  );
}
