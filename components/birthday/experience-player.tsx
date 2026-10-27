"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { PasscodeInput } from "@/components/ui/passcode-input";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api-client";
import { startCelebrationAudio } from "@/lib/audio";
import { getThemeBySlug } from "@/config/themes/registry";
import { romanticRose } from "@/config/themes/romantic-rose";
import { themeCssVars } from "@/lib/validation/theme";
import { BrandingMark } from "@/components/birthday/branding-mark";
import { SealedWelcome } from "@/components/birthday/sealed-welcome";
import { ArrivalGate } from "@/components/birthday/recipient/arrival-gate";
import { BirthdayEnvironment } from "@/components/birthday/recipient/birthday-environment";

const PopBalloonsScene = dynamic(() => import("@/components/birthday/recipient/pop-balloons-scene").then((mod) => mod.PopBalloonsScene));
const BirthdayRevealScene = dynamic(() => import("@/components/birthday/recipient/birthday-reveal-scene").then((mod) => mod.BirthdayRevealScene));
const MakeAWishScene = dynamic(() => import("@/components/birthday/recipient/make-a-wish-scene").then((mod) => mod.MakeAWishScene));
const BlowCandlesScene = dynamic(() => import("@/components/birthday/recipient/blow-candles-scene").then((mod) => mod.BlowCandlesScene));
const CutCakeScene = dynamic(() => import("@/components/birthday/recipient/cut-cake-scene").then((mod) => mod.CutCakeScene));
const GiftUnwrap = dynamic(() => import("@/components/birthday/gift-unwrap").then((mod) => mod.GiftUnwrap));
const MemoryTimelineScene = dynamic(() => import("@/components/birthday/recipient/memory-timeline-scene").then((mod) => mod.MemoryTimelineScene));
const MiniGameScene = dynamic(() => import("@/components/birthday/minigame-scene").then((mod) => mod.MiniGameScene));
const LetterEnvelope = dynamic(() => import("@/components/birthday/letter-envelope").then((mod) => mod.LetterEnvelope));
const FinaleScene = dynamic(() => import("@/components/birthday/recipient/finale-scene").then((mod) => mod.FinaleScene));
import type { BirthdayConfig, SceneId } from "@/lib/validation/birthday-config";
import { buildExperienceFlow, recipientAge } from "@/lib/experience-flow";

export function ExperiencePlayer({
  slug,
  initial,
}: {
  slug: string;
  initial: {
    locked: boolean;
    countdown?: boolean;
    expired?: boolean;
    unlocksAt?: string;
    recipientName: string;
    themeId?: string | null;
    configuration?: BirthdayConfig;
  };
}) {
  const [locked, setLocked] = useState(initial.locked);
  const [config, setConfig] = useState(initial.configuration);
  const [passcode, setPasscode] = useState("");
  const [scene, setScene] = useState<SceneId>("welcome");
  const [lit, setLit] = useState(true);
  const [sliced, setSliced] = useState(false);
  const [openedLetter, setOpenedLetter] = useState(false);
  const [openedGifts, setOpenedGifts] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const reduced =
    usePrefersReducedMotion() ||
    config?.motionIntensity === "low" ||
    config?.accessibility.reducedMotion ||
    config?.accessibility.lowEffects ||
    config?.performanceMode === "low";

  const theme = getThemeBySlug(config?.themeId ?? initial.themeId ?? "romantic-rose") ?? romanticRose;
  const styles = {
    ...themeCssVars(theme.palette),
    ...(config?.branding.enabled && config.branding.primaryColor
      ? { "--theme-primary": config.branding.primaryColor }
      : {}),
    ...(config?.branding.enabled && config.branding.accentColor
      ? { "--theme-accent": config.branding.accentColor }
      : {}),
  };
  const flow = useMemo(() => buildExperienceFlow(config), [config]);

  useEffect(() => {
    if (!config) return;
    if (scene === "loading") {
      const timer = window.setTimeout(() => setScene("welcome"), reduced ? 200 : 800);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [config, scene, reduced]);

  useEffect(() => {
    if (config && !locked && !initial.countdown && !initial.expired) {
      void api.recordView(slug);
    }
  }, [config, locked, slug, initial.countdown, initial.expired]);

  useEffect(() => {
    void import("@/components/birthday/recipient/pop-balloons-scene");
    void import("@/components/birthday/recipient/birthday-reveal-scene");
    void import("@/components/birthday/recipient/make-a-wish-scene");
  }, []);

  const memories = useMemo(
    () =>
      [...(config?.memories ?? [])].sort((a, b) => (a.date || "").localeCompare(b.date || "")),
    [config?.memories],
  );

  async function unlock() {
    try {
      const result = await api.unlock(slug, passcode);
      setConfig(result.configuration);
      setLocked(false);
      setScene("loading");
    } catch (unlockError) {
      setError(unlockError instanceof Error ? unlockError.message : "Unlock failed");
    }
  }

  function continueSurprise() {
    if (!config) return;
    setScene(flow.includes("balloon-pop") ? "balloon-pop" : "reveal");
  }

  async function playMusic() {
    if (!config) return;
    await startCelebrationAudio(
      config.audio.trackId ?? "soft-piano-rose",
      false,
      0.08,
      config.audio.songPreview,
    );
  }

  function nextAfter(current: SceneId) {
    const index = flow.indexOf(current);
    setScene(flow[index + 1] ?? "finale");
  }

  if (initial.expired) {
    return (
      <ArrivalGate
        eyebrow="Closed"
        title="This surprise has expired"
        body="The creator set an expiry date that has already passed."
      >
        <a className="font-semibold text-primary" href="/expired">
          Learn more
        </a>
      </ArrivalGate>
    );
  }

  if (initial.countdown) {
    return <CountdownGate name={initial.recipientName} unlocksAt={initial.unlocksAt} />;
  }

  if (locked) {
    return (
      <ArrivalGate
        eyebrow="Sealed"
        title={`A sealed gift for ${initial.recipientName || "you"}`}
        body="Enter the passcode the sender shared separately."
      >
        <PasscodeInput value={passcode} onChange={setPasscode} />
        {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
        <Button className="mt-5" onClick={() => void unlock()} data-testid="unlock-birthday">
          Unlock
        </Button>
      </ArrivalGate>
    );
  }

  if (!config) {
    return <p className="text-white">This birthday is not available.</p>;
  }

  const textClass =
    config.accessibility.textSize === "l" ? "text-lg" : config.accessibility.textSize === "s" ? "text-sm" : "text-base";
  const immersive =
    scene === "loading" || scene === "welcome" || scene === "balloon-pop" || scene === "reveal" || scene === "cake" || scene === "candles" || scene === "cake-cut" || scene === "gift-box" || scene === "memories" || scene === "letter" || scene === "finale";

  return (
    <section
      className={
        immersive
          ? "relative min-h-[calc(100dvh-1.5rem)] text-center sm:min-h-[calc(100dvh-2.5rem)]"
          : `min-h-[80vh] overflow-hidden rounded-[28px] p-5 text-center shadow-2xl ${textClass}`
      }
      style={
        (immersive
          ? styles
          : {
              ...styles,
              background: "var(--theme-bg)",
              color: "var(--theme-text)",
              filter: config.accessibility.highContrast ? "contrast(1.2)" : undefined,
            }) as CSSProperties
      }
      data-testid="experience-player"
      data-scene={scene}
    >
      {immersive && scene !== "loading" && scene !== "candles" && scene !== "cake-cut" ? <BirthdayEnvironment reduced={reduced} className="z-0" /> : null}
      {scene === "loading" ? (
        <div className="flex min-h-[calc(100dvh-2rem)] flex-col items-center justify-center text-white">
          <span className="studio-glow mb-8 h-16 w-16 rounded-full border border-white/25 bg-white/10 shadow-[0_0_40px_rgba(232,85,140,0.45)]" />
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-lavender">Preparing</p>
          <h1 className="studio-rise mt-4 font-display text-4xl md:text-5xl">Getting your surprise ready</h1>
        </div>
      ) : null}

      {scene === "welcome" ? (
        <SealedWelcome
          name={config.recipient.nickname || config.recipient.name}
          themeName={theme.name}
          themeSlug={theme.slug}
          locale={config.locale}
          reduced={reduced}
          onContinue={continueSurprise}
          onPlayMusic={() => void playMusic()}
        />
      ) : null}

      {scene === "balloon-pop" ? (
        <PopBalloonsScene count={config.balloonCount} reduced={reduced} onAdvance={() => nextAfter("balloon-pop")} />
      ) : null}

      {scene === "reveal" ? (
        <BirthdayRevealScene
          name={config.recipient.nickname || config.recipient.name}
          ageLabel={
            config.recipient.showAge && recipientAge(config.recipient.birthDate) !== null
              ? `${recipientAge(config.recipient.birthDate)} today`
              : undefined
          }
          reduced={reduced}
          onContinue={() => nextAfter("reveal")}
        />
      ) : null}

      {scene === "cake" ? (
        <MakeAWishScene locale={config.locale} reduced={reduced} onContinue={() => nextAfter("cake")} />
      ) : null}

      {scene === "candles" ? (
        <BlowCandlesScene cake={config.cake} candleLook={config.candleLook} reduced={reduced} onBlow={() => setLit(false)} onAdvance={() => nextAfter("candles")} />
      ) : null}

      {scene === "cake-cut" ? (
        <CutCakeScene cake={config.cake} reduced={reduced} onCut={() => setSliced(true)} onAdvance={() => nextAfter("cake-cut")} />
      ) : null}

      {scene === "gift-box" ? (
        <GiftUnwrap
          gifts={config.gifts}
          opened={openedGifts}
          reduced={reduced}
          onOpen={(id) => setOpenedGifts((current) => (current.includes(id) ? current : [...current, id]))}
          onContinue={() => nextAfter("gift-box")}
        />
      ) : null}

      {scene === "memories" ? (
        <MemoryTimelineScene
          memories={memories}
          reduced={reduced}
          allowDownload={config.privacy.allowDownload}
          onContinue={() => nextAfter("memories")}
        />
      ) : null}

      {scene === "video-voice" ? (
        <div>
          <h2 className="studio-rise font-display text-5xl">Voice notes</h2>
          <div className="mx-auto mt-8 max-w-xl space-y-4">
            {config.voiceNotes.map((note) => (
              <figure key={note.id} className="rounded-3xl border border-white/15 bg-white/10 p-5 text-left backdrop-blur">
                <figcaption className="mb-2 font-semibold">{note.title}</figcaption>
                <audio controls src={note.url} className="w-full" />
                {note.transcript ? <p className="mt-2 text-sm opacity-80">{note.transcript}</p> : null}
              </figure>
            ))}
          </div>
          <Button className="mt-6" variant="rose" onClick={() => nextAfter("video-voice")}>
            Read the letter
          </Button>
        </div>
      ) : null}

      {scene === "mini-game" ? (
        <MiniGameScene config={config} reduced={reduced} onSkip={() => nextAfter("mini-game")} />
      ) : null}

      {scene === "letter" ? (
        <LetterEnvelope
          content={config.letter.content}
          signature={config.letter.signature}
          opened={openedLetter}
          reduced={reduced}
          onOpen={() => setOpenedLetter(true)}
          onFinish={() => nextAfter("letter")}
          onSkip={() => nextAfter("letter")}
        />
      ) : null}

      {scene === "finale" ? (
        <FinaleScene
          slug={slug}
          name={config.recipient.nickname || config.recipient.name}
          reduced={reduced}
          allowShare={config.privacy.allowShare}
          allowDownload={config.privacy.allowDownload}
          memories={config.memories}
          onReplay={() => {
            setLit(true);
            setSliced(false);
            setOpenedLetter(false);
            setOpenedGifts([]);
            setScene("welcome");
          }}
        />
      ) : null}
      {scene === "loading" || scene === "welcome" || scene === "balloon-pop" || scene === "reveal" || scene === "cake" || scene === "candles" || scene === "cake-cut" || scene === "gift-box" || scene === "memories" || scene === "letter" || scene === "finale" ? null : (
        <BrandingMark branding={config.branding} />
      )}
    </section>
  );
}

function CountdownGate({ name, unlocksAt }: { name: string; unlocksAt?: string }) {
  const [now, setNow] = useState(() => Date.now());
  const target = unlocksAt ? new Date(unlocksAt).getTime() : now;
  const remaining = Math.max(0, target - now);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const next = Date.now();
      setNow(next);
      if (unlocksAt && next >= new Date(unlocksAt).getTime()) {
        window.location.reload();
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [unlocksAt]);

  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3_600);
  const minutes = Math.floor((totalSeconds % 3_600) / 60);
  const seconds = totalSeconds % 60;
  const opensOn = unlocksAt
    ? new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", timeZone: "Asia/Kolkata" }).format(new Date(unlocksAt))
    : "their birthday";
  const units = [
    ["Days", days],
    ["Hours", hours],
    ["Minutes", minutes],
    ["Seconds", seconds],
  ] as const;

  return (
    <section className="relative flex min-h-[calc(100dvh-1.5rem)] flex-col overflow-hidden rounded-[22px] border border-[#D6AD63]/35 bg-[#100817] text-center text-[#FFF6EA] sm:min-h-[calc(100dvh-2.5rem)] sm:rounded-[32px]">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 hidden bg-cover bg-center sm:block" style={{ backgroundImage: "url(/rooms/lights-off.jpg?v=2)" }} />
        <div
          className="absolute inset-0 bg-no-repeat sm:hidden"
          style={{ backgroundImage: "url(/rooms/lights-off.jpg?v=2)", backgroundSize: "128% auto", backgroundPosition: "center bottom" }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,8,23,0.72)_0%,rgba(16,8,23,0.45)_52%,rgba(16,8,23,0.2)_100%)]" />
      </div>
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 py-10">
        <p className="flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-[#D6AD63]">
          <span className="h-px w-8 bg-[#D6AD63]/50" />
          Not yet
          <span className="h-px w-8 bg-[#D6AD63]/50" />
        </p>
        <h1 className="mt-5 max-w-3xl font-display text-4xl leading-tight text-[#FFF6EA] sm:text-6xl">
          {name ? `Waiting for ${name}` : "The surprise is waiting"}
        </h1>
        <p className="mt-4 max-w-md text-sm leading-6 text-[#E7D7C4] sm:text-base">
          It opens at 12:00 AM on {opensOn}. Until then, the room stays dark.
        </p>
        <div className="mt-8 grid grid-cols-4 gap-2 sm:gap-3" aria-live="off">
          {units.map(([label, value]) => (
            <div key={label} className="min-w-[4.2rem] rounded-2xl border border-[#D6AD63]/40 bg-[#100817]/70 px-2 py-3 backdrop-blur-sm sm:min-w-[5.5rem] sm:px-3">
              <p className="font-display text-3xl text-[#F2D7A6] sm:text-5xl">{String(value).padStart(2, "0")}</p>
              <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.16em] text-[#E7D7C4]">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return reduced;
}
