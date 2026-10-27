import { VeluneSignature } from "@/components/birthday/recipient/velune-signature";

const stars = [
  { left: "12%", top: "18%", delay: "0s" },
  { left: "28%", top: "12%", delay: "1.1s" },
  { left: "78%", top: "16%", delay: "0.4s" },
  { left: "84%", top: "28%", delay: "1.8s" },
  { left: "18%", top: "72%", delay: "0.8s" },
  { left: "70%", top: "78%", delay: "1.4s" },
];

export function GiftIntroductionScene({
  reduced,
  busy,
  onLights,
}: {
  reduced: boolean;
  busy: boolean;
  onLights: () => void;
}) {
  return (
    <div className={`absolute inset-0 flex flex-col bg-[#100817] text-[#FFF6EA] ${busy && !reduced ? "room-lighting" : ""}`}>
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="room-photo absolute inset-0 hidden bg-cover bg-center sm:block"
            style={{ backgroundImage: "url(/rooms/lights-off.jpg?v=2)" }}
        />
        <div
          className="room-photo absolute inset-0 bg-no-repeat sm:hidden"
          style={{
            backgroundImage: "url(/rooms/lights-off.jpg?v=2)",
            backgroundSize: "128% auto",
            backgroundPosition: "center bottom",
          }}
        />
        <div className="room-scrim absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,8,23,0.55)_0%,rgba(16,8,23,0.22)_48%,rgba(16,8,23,0.05)_100%)]" />
        {stars.map((star) => (
          <span
            key={`${star.left}-${star.top}`}
            className={`absolute h-1 w-1 rounded-full bg-[#F2D7A6] ${reduced ? "opacity-70" : "still-twinkle"}`}
            style={{ left: star.left, top: star.top, animationDelay: star.delay }}
          />
        ))}
      </div>

      <div className={`room-copy relative z-10 flex flex-1 flex-col items-center justify-center px-5 text-center ${reduced ? "" : "velune-enter"}`}>
        <div className={`mb-3 text-[#D6AD63] ${reduced ? "" : "room-heart"}`} aria-hidden="true">
          <svg viewBox="0 0 24 24" className="mx-auto h-4 w-4">
            <path d="M12 20s-7-4.4-7-9.2C5 8 6.8 6.4 8.7 6.4c1.2 0 2.2.6 3.3 1.8 1.1-1.2 2.1-1.8 3.3-1.8 1.9 0 3.7 1.6 3.7 4.4C19 15.6 12 20 12 20z" fill="currentColor" />
          </svg>
        </div>
        <p className="flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-[#D6AD63] sm:text-xs">
          <span className="h-px w-8 bg-[#D6AD63]/50" />
          The lights are off
          <span className="h-px w-8 bg-[#D6AD63]/50" />
        </p>
        <h2 className="mt-5 max-w-3xl font-display text-[2.15rem] leading-[1.08] text-[#FFF6EA] sm:text-6xl">
          Shhhh...
          <br />
          The room is waiting for you.
        </h2>
        <p className="mt-4 max-w-md text-sm leading-6 text-[#E7D7C4] sm:text-base">Someone left them off on purpose. Turn them on when you are ready.</p>
        <div className="mt-8 flex items-center justify-center">
          <button
            type="button"
            className="inline-flex h-12 min-h-11 min-w-44 items-center justify-center rounded-full bg-[#D6AD63] px-7 text-sm font-semibold text-[#100817] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AD63] focus-visible:ring-offset-2 focus-visible:ring-offset-[#100817] active:scale-[0.98] disabled:opacity-80"
            disabled={busy}
            onClick={onLights}
          >
            Turn on the lights
          </button>
        </div>
      </div>
      <VeluneSignature className="room-copy relative z-10 mb-6 mt-0" />
    </div>
  );
}
