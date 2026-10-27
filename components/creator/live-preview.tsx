import { findCatalogCake } from "@/config/cakes/catalog";
import { PlantedCandles } from "@/components/birthday/recipient/candles/planted-candles";
import { musicCatalog } from "@/config/music/catalog";
import type { BirthdayConfig } from "@/lib/validation/birthday-config";
import type { ThemePack } from "@/lib/validation/theme";
import { CakeVisual } from "@/components/party/cake-visual";

const letterClass: Record<ThemePack["typography"]["letterStyle"], string> = {
  script: "font-display italic",
  serif: "font-display",
  rounded: "font-sans",
  pixel: "font-mono",
  clean: "font-sans",
};

export function LivePreview({ config, theme }: { config: BirthdayConfig; theme: ThemePack }) {
  const palette = theme.palette;
  const cake = findCatalogCake(config.cake);
  const assets = new Set(config.partyAssetIds);
  const track = musicCatalog.find((item) => item.id === config.audio.trackId);
  const name = config.recipient.name.trim() || "Their name";
  const letter = config.letter.content.trim();
  const showGift = assets.has("gift-box") || config.interactions.giftOpening || config.gifts.length > 0;
  const balloonColors = [palette.primary, palette.accent, palette.secondary];

  return (
    <div
      data-testid="live-preview"
      className="overflow-hidden rounded-[28px] border shadow-[0_24px_50px_-32px_rgba(16,9,31,0.65)]"
      style={{ background: palette.background, color: palette.text, borderColor: palette.surface }}
    >
      <div
        className="relative px-4 pb-4 pt-5"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${palette.primary}55, transparent 42%), radial-gradient(circle at 100% 80%, ${palette.secondary}40, transparent 36%), ${palette.background}`,
        }}
      >
        <p className="text-[10px] tracking-[0.22em]" style={{ color: palette.muted }}>
          Live preview
        </p>
        <h2 className="mt-2 font-display text-[1.7rem] leading-none">{name}</h2>
        <p className="mt-2 text-xs" style={{ color: palette.muted }}>
          {theme.name}
        </p>

        {assets.has("fairy-lights") ? (
          <div className="relative mt-4 h-6" aria-hidden="true">
            <span className="absolute left-2 right-2 top-1 h-px" style={{ background: palette.accent }} />
            {["18%", "38%", "58%", "78%"].map((left) => (
              <span
                key={left}
                className="absolute top-1 h-3 w-2 -translate-x-1/2 rounded-b-full"
                style={{ left, background: palette.accent }}
              />
            ))}
          </div>
        ) : null}

        {assets.has("name-banner") ? (
          <div className="mt-3">
            <div className="flex justify-center gap-1" aria-hidden="true">
              {[palette.primary, palette.accent, palette.secondary, palette.primary].map((color, index) => (
                <span key={index} className="h-3 w-4" style={{ background: color, clipPath: "polygon(0 0, 100% 0, 50% 100%)" }} />
              ))}
            </div>
            <p
              className="mx-auto mt-1 max-w-full truncate rounded-full px-3 py-1 text-center text-xs"
              style={{ background: palette.surface, color: palette.text }}
            >
              {name}
            </p>
          </div>
        ) : null}

        {assets.has("round-balloons") ? (
          <div className="mt-3 flex flex-wrap items-end justify-center gap-1.5" aria-hidden="true">
            {Array.from({ length: config.balloonCount }, (_, index) => (
              <span key={index} className="flex flex-col items-center" style={{ marginBottom: index % 2 === 0 ? 0 : 8 }}>
                <span
                  className="block h-7 w-5 rounded-full"
                  style={{ background: balloonColors[index % balloonColors.length] }}
                />
                <span className="h-3 w-px" style={{ background: palette.accent }} />
              </span>
            ))}
          </div>
        ) : null}

        <div className="relative mt-3">
          {assets.has("paper-confetti") ? (
            <div className="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
              {[
                { left: "6%", top: "12%", rotate: "-24deg", color: palette.primary },
                { left: "18%", top: "28%", rotate: "16deg", color: palette.accent },
                { left: "78%", top: "10%", rotate: "28deg", color: palette.secondary },
                { left: "88%", top: "34%", rotate: "-12deg", color: palette.accent },
                { left: "10%", top: "62%", rotate: "20deg", color: palette.primary },
                { left: "84%", top: "70%", rotate: "-18deg", color: palette.text },
              ].map((bit) => (
                <span
                  key={`${bit.left}-${bit.top}`}
                  className="absolute h-2 w-3 rounded-[1px]"
                  style={{ left: bit.left, top: bit.top, background: bit.color, transform: `rotate(${bit.rotate})` }}
                />
              ))}
            </div>
          ) : null}
          <div className="relative z-20 aspect-square overflow-hidden rounded-[22px]" style={{ background: palette.surface }}>
            {cake ? (
              <img src={cake.anime} alt="" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center">
                <CakeVisual cake={config.cake} lit={config.interactions.candles} className="mt-0" />
              </div>
            )}
            {cake && config.interactions.candles ? <PlantedCandles cakeId={cake.id} lookId={config.candleLook} /> : null}
          </div>
        </div>

        <p className="mt-3 text-center text-sm" style={{ color: palette.muted }}>
          {cake?.name ?? "Cake"}
          {config.cake.message.trim() ? ` · ${config.cake.message.trim()}` : ""}
        </p>

        <div className="mt-3 rounded-[20px] px-3 py-3" style={{ background: palette.surface }}>
          <p className={`text-sm leading-6 ${letterClass[theme.typography.letterStyle]} line-clamp-6 whitespace-pre-wrap`}>
            {letter || "The letter is still unwritten."}
          </p>
          {config.letter.signature.trim() ? (
            <p className="mt-2 text-xs" style={{ color: palette.muted }}>
              {config.letter.signature.trim()}
            </p>
          ) : null}
        </div>

        {showGift ? (
          <div className="mt-3 flex items-center gap-3">
            <span className="relative h-8 w-8 shrink-0" aria-hidden="true">
              <span className="absolute inset-x-0 bottom-0 top-2 rounded-sm" style={{ background: palette.primary }} />
              <span className="absolute inset-x-0 top-1 h-2 rounded-sm" style={{ background: palette.accent }} />
            </span>
            <p className="min-w-0 truncate text-xs" style={{ color: palette.muted }}>
              {config.gifts[0]?.title.trim() || "Gift box"}
            </p>
          </div>
        ) : null}

        <div className="mt-3 space-y-1 text-xs" style={{ color: palette.muted }}>
          {(config.audio.songTitle?.trim() || track?.title) ? (
            <p>
              {config.audio.songTitle?.trim()
                ? `${config.audio.songTitle.trim()}${config.audio.songArtist?.trim() ? ` · ${config.audio.songArtist.trim()}` : ""}`
                : track?.title}
            </p>
          ) : null}
          {config.memories.length > 0 ? (
            <p>
              {config.memories.length === 1 ? "1 memory" : `${config.memories.length} memories`}
              {config.memories[0]?.title.trim() ? ` · ${config.memories[0].title.trim()}` : ""}
            </p>
          ) : null}
          {config.voiceNotes.length > 0 ? <p>{config.voiceNotes[0]?.title.trim() || "A voice note"}</p> : null}
          {config.privacy.passcodeEnabled ? <p>Opens with a passcode</p> : null}
        </div>
      </div>
    </div>
  );
}
