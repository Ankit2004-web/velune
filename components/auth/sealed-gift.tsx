import { useId } from "react";

export function SealedGift({ compact = false }: { compact?: boolean }) {
  const id = useId().replace(/:/g, "");
  const size = compact ? "h-[8.6rem] w-[8.8rem]" : "h-[15.2rem] w-[15.4rem]";

  return (
    <div className={`velune-float relative ${size}`} aria-hidden="true">
      <span className="absolute left-1/2 top-10 h-28 w-28 -translate-x-1/2 rounded-full bg-[#4B2A91]/22 blur-3xl" />
      <span className="absolute left-[62%] top-16 h-16 w-16 -translate-x-1/2 rounded-full bg-[#D9829B]/30 blur-2xl" />
      <svg viewBox="0 0 220 220" className="relative h-full w-full drop-shadow-[0_28px_36px_rgba(33,19,79,0.3)]">
        <defs>
          <linearGradient id={`${id}-back`} x1="110" y1="20" x2="200" y2="180">
            <stop offset="0%" stopColor="#4B2A91" />
            <stop offset="100%" stopColor="#21134F" />
          </linearGradient>
          <linearGradient id={`${id}-lining`} x1="100" y1="30" x2="190" y2="170">
            <stop offset="0%" stopColor="#F7F4FF" />
            <stop offset="35%" stopColor="#E9B7C5" />
            <stop offset="100%" stopColor="#D9829B" />
          </linearGradient>
          <linearGradient id={`${id}-front`} x1="24" y1="28" x2="130" y2="190">
            <stop offset="0%" stopColor="#3D2480" />
            <stop offset="60%" stopColor="#2D1B69" />
            <stop offset="100%" stopColor="#21134F" />
          </linearGradient>
        </defs>
        <rect x="98" y="30" width="88" height="134" rx="16" fill={`url(#${id}-back)`} transform="rotate(18 142 97)" />
        <rect x="104" y="40" width="72" height="116" rx="13" fill={`url(#${id}-lining)`} transform="rotate(18 140 98)" />
        <rect x="36" y="38" width="96" height="142" rx="18" fill={`url(#${id}-front)`} />
        <path d="M118 68v84" stroke="#C9A45C" strokeWidth="1.5" strokeLinecap="round" opacity="0.82" />
        <circle cx="118" cy="114" r="6.2" fill="#C9A45C" />
        <circle cx="118" cy="114" r="2.3" fill="#FCFAF7" />
      </svg>
    </div>
  );
}
