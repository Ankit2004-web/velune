export function GlassHeart({ reduced, burst }: { reduced: boolean; burst: number }) {
  return (
    <div className={`relative mx-auto h-36 w-40 sm:h-44 sm:w-52 ${reduced ? "" : "finale-heart"}`} aria-hidden="true">
      <span className={`absolute inset-8 rounded-full bg-[#E8558C]/45 blur-2xl ${reduced ? "" : "finale-haze"}`} />
      <svg viewBox="0 0 220 180" className={`absolute inset-0 h-full w-full ${reduced ? "" : "finale-orbit"}`}>
        <ellipse cx="110" cy="92" rx="92" ry="30" fill="none" stroke="#f3d48a" strokeWidth="2.2" opacity="0.9" />
        <circle cx="202" cy="92" r="3.5" fill="#fff6d4" />
        <circle cx="18" cy="92" r="2.2" fill="#fff1c4" opacity="0.8" />
      </svg>
      <svg viewBox="0 0 220 180" className="relative mx-auto h-full w-[78%]">
        <defs>
          <linearGradient id="velune-glass-heart" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff0f6" stopOpacity="0.95" />
            <stop offset="42%" stopColor="#f34d91" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#9a2d62" stopOpacity="0.88" />
          </linearGradient>
          <linearGradient id="velune-heart-shine" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M110 156 C 48 112, 28 78, 52 52 C 72 32, 96 40, 110 64 C 124 40, 148 32, 168 52 C 192 78, 172 112, 110 156 Z"
          fill="url(#velune-glass-heart)"
          stroke="#fff4f8"
          strokeWidth="3"
        />
        <path d="M78 62 C 70 78, 74 96, 90 108" fill="none" stroke="url(#velune-heart-shine)" strokeWidth="6" strokeLinecap="round" />
        <path d="M110 156 C 48 112, 28 78, 52 52 C 72 32, 96 40, 110 64 C 124 40, 148 32, 168 52 C 192 78, 172 112, 110 156 Z" fill="none" stroke="#D7A23B" strokeWidth="1" opacity="0.55" />
      </svg>
      {burst > 0
        ? ["18%", "70%", "46%", "78%"].map((left, index) => (
            <svg
              key={`${burst}-${left}`}
              viewBox="0 0 24 24"
              className="finale-burst absolute h-4 w-4 text-[#f8e7b0]"
              style={{ left, top: index % 2 ? "18%" : "8%", animationDelay: `${index * 70}ms` }}
            >
              <path d="M12 1 L13.6 9.2 L22 12 L13.6 14.8 L12 23 L10.4 14.8 L2 12 L10.4 9.2 Z" fill="currentColor" />
            </svg>
          ))
        : null}
    </div>
  );
}
