export function CakeKnife({
  cutting,
  disabled,
  onCut,
}: {
  cutting: boolean;
  disabled: boolean;
  onCut: () => void;
}) {
  return (
    <button
      type="button"
      className={`cake-knife absolute left-[54%] top-[10%] z-30 w-[34%] max-w-[8.5rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-accent)] disabled:cursor-default sm:left-[62%] sm:top-[14%] sm:w-[30%] sm:max-w-[11rem] ${cutting ? "cake-knife-cut" : ""}`}
      aria-label="Cut the cake"
      disabled={disabled}
      onClick={onCut}
    >
      <svg viewBox="0 0 220 52" className="h-12 w-full drop-shadow-[0_10px_8px_rgba(0,0,0,0.38)] sm:h-14">
        <defs>
          <linearGradient id="velune-knife-blade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f7f8fb" />
            <stop offset="42%" stopColor="#d5dbe3" />
            <stop offset="100%" stopColor="#8e98a6" />
          </linearGradient>
          <linearGradient id="velune-knife-edge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#c5ced8" />
          </linearGradient>
          <linearGradient id="velune-knife-handle" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5c4634" />
            <stop offset="45%" stopColor="#2c2118" />
            <stop offset="100%" stopColor="#120e0b" />
          </linearGradient>
        </defs>
        <path d="M6 30 C 48 18, 110 10, 158 8 L 164 16 L 154 22 L 12 36 Z" fill="url(#velune-knife-blade)" />
        <path d="M8 33 C 50 22, 112 15, 156 14 L 152 20 L 14 36 Z" fill="url(#velune-knife-edge)" />
        <path d="M22 28 C 70 18, 120 14, 150 13" fill="none" stroke="white" strokeWidth="1.1" opacity="0.8" />
        <path d="M150 7 L 168 6 L 166 24 L 148 22 Z" fill="#e7c98a" />
        <path d="M152 10 L 166 9 L 165 14 L 151 15 Z" fill="#fff6df" opacity="0.7" />
        <path d="M164 8 C 176 6, 196 6, 210 12 L 208 28 C 194 24, 176 24, 164 22 Z" fill="url(#velune-knife-handle)" />
        <circle cx="176" cy="16" r="1.5" fill="#d7dde4" />
        <circle cx="188" cy="16" r="1.5" fill="#d7dde4" />
        <circle cx="200" cy="17" r="1.5" fill="#d7dde4" />
      </svg>
    </button>
  );
}
