"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { PasscodeInput } from "@/components/ui/passcode-input";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api-client";
import { startCelebrationAudio } from "@/lib/audio";
import { getThemeBySlug } from "@/config/themes/registry";
import { romanticRose } from "@/config/themes/romantic-rose";
import { themeCssVars } from "@/lib/validation/theme";
import { MiniGameScene } from "@/components/birthday/minigame-scene";
import { BrandingMark } from "@/components/birthday/branding-mark";
import { BirthdayRevealScene } from "@/components/birthday/recipient/birthday-reveal-scene";
import { BlowCandlesScene } from "@/components/birthday/recipient/blow-candles-scene";
import { CutCakeScene } from "@/components/birthday/recipient/cut-cake-scene";
import { MakeAWishScene } from "@/components/birthday/recipient/make-a-wish-scene";
import { MemoryTimelineScene } from "@/components/birthday/recipient/memory-timeline-scene";
import { PopBalloonsScene } from "@/components/birthday/recipient/pop-balloons-scene";
import { SealedWelcome } from "@/components/birthday/sealed-welcome";
import { GiftUnwrap } from "@/components/birthday/gift-unwrap";
import { LetterEnvelope } from "@/components/birthday/letter-envelope";
import { FinaleScene } from "@/components/birthday/recipient/finale-scene";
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
    await startCelebrationAudio(config.audio.trackId ?? "soft-piano-rose", false);
  }

  function nextAfter(current: SceneId) {
    const index = flow.indexOf(current);
    setScene(flow[index + 1] ?? "finale");
  }

  if (initial.expired) {
    return (
      <section className="mx-auto max-w-md rounded-lg bg-white p-6 text-center shadow-lg">
        <h1 className="font-display text-3xl text-violet-900">This surprise has expired</h1>
        <p className="mt-2 text-sm text-[#6B6280]">The creator set an expiry date that has already passed.</p>
        <a className="mt-4 inline-block font-semibold text-primary" href="/expired">
          Learn more
        </a>
      </section>
    );
  }

  if (initial.countdown) {
    return <CountdownGate name={initial.recipientName} unlocksAt={initial.unlocksAt} />;
  }

  if (locked) {
    return (
      <section className="mx-auto max-w-md rounded-lg bg-white p-6 text-center shadow-lg">
        <h1 className="font-display text-3xl text-violet-900">A sealed gift for {initial.recipientName || "you"}</h1>
        <p className="mt-2 text-sm text-[#6B6280]">Enter the passcode the sender shared separately.</p>
        <div className="mt-5">
          <PasscodeInput value={passcode} onChange={setPasscode} />
        </div>
        {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
        <Button className="mt-5" onClick={() => void unlock()} data-testid="unlock-birthday">
          Unlock
        </Button>
      </section>
    );
  }

  if (!config) {
    return <p className="text-white">This birthday is not available.</p>;
  }

  const textClass =
    config.accessibility.textSize === "l" ? "text-lg" : config.accessibility.textSize === "s" ? "text-sm" : "text-base";
  const immersive =
    scene === "welcome" || scene === "balloon-pop" || scene === "reveal" || scene === "cake" || scene === "candles" || scene === "cake-cut" || scene === "gift-box" || scene === "memories" || scene === "letter" || scene === "finale";

  return (
    <section
      className={
        immersive
          ? "min-h-[calc(100dvh-1.5rem)] text-center sm:min-h-[calc(100dvh-2.5rem)]"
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
      {scene === "loading" ? (
        <div>
          <p className="text-xs uppercase tracking-[0.25em] opacity-80">Preparing</p>
          <h1 className="mt-4 font-display text-4xl">Getting your surprise ready</h1>
        </div>
      ) : null}

      {scene === "welcome" ? (
        <SealedWelcome
          name={config.recipient.nickname || config.recipient.name}
          themeName={theme.name}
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
        <BlowCandlesScene reduced={reduced} onBlow={() => setLit(false)} onAdvance={() => nextAfter("candles")} />
      ) : null}

      {scene === "cake-cut" ? (
        <CutCakeScene reduced={reduced} onCut={() => setSliced(true)} onAdvance={() => nextAfter("cake-cut")} />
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
          <h2 className="font-display text-4xl">Voice notes</h2>
          <div className="mx-auto mt-6 max-w-xl space-y-4">
            {config.voiceNotes.map((note) => (
              <figure key={note.id} className="rounded-lg bg-white/10 p-4 text-left">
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
      {scene === "welcome" || scene === "balloon-pop" || scene === "reveal" || scene === "cake" || scene === "candles" || scene === "cake-cut" || scene === "gift-box" || scene === "memories" || scene === "letter" || scene === "finale" ? null : (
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

  const hours = Math.floor(remaining / 3_600_000);
  const minutes = Math.floor((remaining % 3_600_000) / 60_000);
  const seconds = Math.floor((remaining % 60_000) / 1000);

  return (
    <section className="mx-auto max-w-md rounded-lg bg-white p-6 text-center shadow-lg">
      <h1 className="font-display text-3xl text-violet-900">A surprise for {name || "you"} is on its way</h1>
      <p className="mt-2 text-sm text-[#6B6280]">This birthday unlocks at the scheduled time.</p>
      <p className="mt-6 font-display text-4xl text-violet-900">
        {hours}h {minutes}m {seconds}s
      </p>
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
