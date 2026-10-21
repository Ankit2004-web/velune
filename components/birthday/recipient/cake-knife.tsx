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
      className={`cake-knife absolute right-0 top-[18%] z-30 w-32 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC] disabled:cursor-default sm:right-[2%] sm:top-[20%] sm:w-44 ${cutting ? "cake-knife-cut" : ""}`}
      aria-label="Cut the cake"
      disabled={disabled}
      onClick={onCut}
    >
      <svg viewBox="0 0 220 52" className="h-12 w-full drop-shadow-[0_10px_8px_rgba(0,0,0,0.38)] sm:h-14">
        <defs>
          <linearGradient id="velune-knife-blade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff8e4" />
            <stop offset="40%" stopColor="#f3d48a" />
            <stop offset="100%" stopColor="#b8862d" />
          </linearGradient>
          <linearGradient id="velune-knife-handle" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f8e7b0" />
            <stop offset="45%" stopColor="#c4923a" />
            <stop offset="100%" stopColor="#6e4712" />
          </linearGradient>
        </defs>
        <path d="M4 27 L150 8 L160 30 L10 34 Z" fill="url(#velune-knife-blade)" />
        <path d="M18 24 L138 12" fill="none" stroke="white" strokeWidth="1.6" opacity="0.75" />
        <path d="M146 8 L164 5 L172 32 L150 31 Z" fill="#6b4510" />
        <rect x="164" y="8" width="50" height="24" rx="11" fill="url(#velune-knife-handle)" />
        <circle cx="180" cy="20" r="2.1" fill="#fff6d4" />
        <circle cx="198" cy="20" r="2.1" fill="#fff6d4" />
      </svg>
    </button>
  );
}
