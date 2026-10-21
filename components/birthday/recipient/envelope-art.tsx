export function EnvelopeArt({
  open,
  breaking,
  reduced,
}: {
  open: boolean;
  breaking: boolean;
  reduced: boolean;
}) {
  return (
    <div className={`relative mx-auto h-56 w-full max-w-lg sm:h-64 ${reduced ? "" : "letter-float"}`} style={{ perspective: "1100px" }}>
      <div className="absolute inset-x-[10%] bottom-[8%] top-[24%] rounded-[20px] bg-gradient-to-br from-[#f8c3d6] via-[#ee7aa4] to-[#c43d6e] shadow-[0_28px_40px_-24px_rgba(40,8,24,0.8)]" />
      <div className="absolute inset-x-[10%] bottom-[8%] top-[24%] overflow-hidden rounded-[20px]">
        <span className="absolute inset-y-0 left-0 w-[46%] bg-gradient-to-r from-[#fff4f8]/35 to-transparent" style={{ clipPath: "polygon(0 0, 78% 50%, 0 100%)" }} />
        <span className="absolute inset-y-0 right-0 w-[46%] bg-gradient-to-l from-[#8d274c]/35 to-transparent" style={{ clipPath: "polygon(100% 0, 22% 50%, 100% 100%)" }} />
        <span className="absolute inset-x-[8%] bottom-[18%] h-px bg-[#fff6d4]/40" />
      </div>
      <div
        className={`absolute inset-x-[10%] top-[6%] h-[48%] origin-top ${breaking && !reduced ? "letter-flap-open" : ""} ${open && !breaking ? "letter-flap-still" : ""}`}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="relative h-full w-full bg-gradient-to-b from-[#f7b4cb] to-[#e25586]" style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}>
          <svg viewBox="0 0 320 150" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path d="M40 28 C 80 48, 90 20, 120 36" fill="none" stroke="#f8e7b0" strokeWidth="1.2" opacity="0.8" />
            <path d="M200 30 C 230 18, 250 46, 286 28" fill="none" stroke="#f8e7b0" strokeWidth="1.2" opacity="0.8" />
            <circle cx="118" cy="34" r="3" fill="#fff6d4" opacity="0.8" />
            <circle cx="206" cy="32" r="3" fill="#fff6d4" opacity="0.8" />
          </svg>
        </div>
      </div>
      {breaking || !open ? (
        <div className="absolute left-1/2 top-[46%] z-20 -translate-x-1/2 -translate-y-1/2">
          <div className={`h-14 w-14 sm:h-16 sm:w-16 ${breaking && !reduced ? "letter-seal-break" : ""} ${reduced ? "" : "letter-seal-shine"}`}>
            <svg viewBox="0 0 64 64" className="h-full w-full drop-shadow-[0_8px_8px_rgba(80,20,20,0.35)]" aria-hidden="true">
              <defs>
                <radialGradient id="velune-wax" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#ffe7a8" />
                  <stop offset="45%" stopColor="#d7a23b" />
                  <stop offset="100%" stopColor="#8a5a12" />
                </radialGradient>
              </defs>
              <circle cx="32" cy="32" r="28" fill="url(#velune-wax)" />
              <circle cx="32" cy="32" r="22" fill="none" stroke="#fff6d4" strokeWidth="1.2" opacity="0.7" />
              <path d="M32 40s-8-5-8-10.2c0-2.6 2-4.4 4.2-4.4 1.4 0 2.5.7 3.8 2 1.3-1.3 2.4-2 3.8-2 2.2 0 4.2 1.8 4.2 4.4C40 35 32 40 32 40z" fill="#fff8e8" />
            </svg>
          </div>
        </div>
      ) : null}
    </div>
  );
}
