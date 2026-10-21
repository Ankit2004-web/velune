"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { WizardShell } from "@/components/creator/wizard-shell";
import { useBirthdayDraft } from "@/components/creator/use-birthday-draft";
import { CakeVisual } from "@/components/party/cake-visual";
import { CakeCard } from "@/components/party/cake-card";
import { AssetCard } from "@/components/party/asset-card";
import { ThemePreviewCard } from "@/components/theme/theme-preview-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Toggle } from "@/components/ui/toggle";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/components/ui/toast";
import { cakeCatalog } from "@/config/cakes/catalog";
import { musicCatalog } from "@/config/music/catalog";
import { partyCatalog } from "@/config/party/catalog";
import { getPlan } from "@/config/plans";
import { wizardSteps } from "@/config/wizard-steps";
import { api, type SessionDto } from "@/lib/api-client";
import { listReadyThemes } from "@/lib/theme/resolver";
import { getThemeBySlug } from "@/config/themes/registry";
import { ProLaunchPanel } from "@/components/creator/pro-launch-panel";
import { assertEntitlements } from "@/lib/entitlements";
import { withSyncedScenes } from "@/lib/experience-flow";

export function CreatorStudio({ initialId, initialStep }: { initialId?: string; initialStep?: string }) {
  const router = useRouter();
  const { push } = useToast();
  const themes = useMemo(() => listReadyThemes(), []);
  const draft = useBirthdayDraft(initialId);
  const { birthday, config, undo, redo, canUndo, canRedo, saveState, error } = draft;
  const update = (
    updater: (current: typeof config) => typeof config,
    snapshot = true,
  ) => draft.update((current) => withSyncedScenes(updater(current)), snapshot);
  const [step, setStep] = useState<(typeof wizardSteps)[number]["id"]>(
    wizardSteps.some((item) => item.id === initialStep)
      ? (initialStep as (typeof wizardSteps)[number]["id"])
      : "recipient",
  );
  const [passcode, setPasscode] = useState("");
  const [publishing, setPublishing] = useState(false);
  const [session, setSession] = useState<SessionDto | null>(null);
  const [aiDraft, setAiDraft] = useState<string | null>(null);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteUrl, setInviteUrl] = useState<string | null>(null);
  const [vibe, setVibe] = useState("");
  const [themeIdeas, setThemeIdeas] = useState<{ slug: string; name: string; reason: string }[]>([]);
  const theme = getThemeBySlug(config.themeId) ?? themes[0];
  const plan = getPlan(session?.plan ?? "free");

  useEffect(() => {
    void api.getSession().then((result) => setSession(result.user));
  }, []);

  useEffect(() => {
    if (initialStep && wizardSteps.some((item) => item.id === initialStep)) {
      setStep(initialStep as (typeof wizardSteps)[number]["id"]);
    }
  }, [initialStep]);

  function goToStep(next: (typeof wizardSteps)[number]["id"]) {
    setStep(next);
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    url.searchParams.set("step", next);
    window.history.replaceState({}, "", url);
  }

  async function upgrade(planId: string) {
    try {
      const order = await api.createOrder(planId, birthday?.id);
      if (order.localCheckout) {
        await api.simulatePayment(order.orderId);
        const next = await api.getSession();
        setSession(next.user);
        push("Plan upgraded on this account", "success");
      } else {
        push("Razorpay order created. Complete payment with your configured key.", "info");
      }
    } catch (upgradeError) {
      push(upgradeError instanceof Error ? upgradeError.message : "Checkout failed", "error");
    }
  }

  let needsUpgrade = false;
  try {
    assertEntitlements(session?.plan ?? "free", config);
  } catch {
    needsUpgrade = true;
  }

  async function onUpload(file: File) {
    const uploaded = await api.uploadPhoto(file, birthday?.id);
    update((current) => ({
      ...current,
      memories: [
        ...current.memories,
        {
          id: uploaded.media.id,
          title: file.name.replace(/\.[^.]+$/, ""),
          caption: "",
          mediaId: uploaded.media.id,
          url: uploaded.media.url,
          kind: "photo" as const,
        },
      ].slice(0, plan.photos),
    }));
    push("Photo added", "success");
  }

  async function onVoice(file: File) {
    const uploaded = await api.uploadVoice(file, birthday?.id);
    update((current) => ({
      ...current,
      voiceNotes: [
        ...current.voiceNotes,
        {
          id: uploaded.media.id,
          title: file.name.replace(/\.[^.]+$/, ""),
          url: uploaded.media.url,
        },
      ],
    }));
    push("Voice note added", "success");
  }

  async function onVideo(file: File) {
    const uploaded = await api.uploadVideo(file, birthday?.id);
    update((current) => ({
      ...current,
      memories: [
        ...current.memories,
        {
          id: uploaded.media.id,
          title: file.name.replace(/\.[^.]+$/, ""),
          caption: "",
          mediaId: uploaded.media.id,
          url: uploaded.media.url,
          kind: "video" as const,
          posterUrl: uploaded.media.posterUrl,
        },
      ].slice(0, plan.photos),
    }));
    push("Video memory added", "success");
  }

  async function publish() {
    if (!birthday) return;
    setPublishing(true);
    try {
      await api.saveBirthday(birthday.id, config);
      const result = await api.publishBirthday(birthday.id, config.privacy.passcodeEnabled ? passcode : undefined);
      push("Published", "success");
      router.push(`/create/preview?id=${result.birthday.id}`);
    } catch (publishError) {
      push(publishError instanceof Error ? publishError.message : "Publish failed", "error");
    } finally {
      setPublishing(false);
    }
  }

  const stepIndex = wizardSteps.findIndex((item) => item.id === step);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-4xl text-violet-900">Creator Studio</h1>
          <p className="text-sm text-[#6B6280]">Autosave, undo, and a live preview stay on through every step.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={undo} disabled={!canUndo}>
            Undo
          </Button>
          <Button variant="ghost" onClick={redo} disabled={!canRedo}>
            Redo
          </Button>
        </div>
      </div>
      {error ? <p className="mb-4 text-sm text-danger">{error}</p> : null}
      <WizardShell
        current={step}
        onStepSelect={(id) => goToStep(id as typeof step)}
        saveState={saveState}
        preview={
          <div data-testid="live-preview">
            <p className="font-display text-3xl">{config.recipient.name || "Recipient"}</p>
            <p className="mt-2 text-sm text-lavender">
              {theme?.name} · {config.cake.family} · {config.balloonCount} balloons
            </p>
            <CakeVisual cake={config.cake} className="mt-4" />
          </div>
        }
        footer={
          <div className="flex justify-between gap-3">
            <Button
              variant="secondary"
              onClick={() => goToStep(wizardSteps[Math.max(0, stepIndex - 1)]?.id ?? "recipient")}
              disabled={stepIndex === 0}
            >
              Back
            </Button>
            {step === "delivery" || step === "preview" ? (
              <Button onClick={() => void publish()} loading={publishing} data-testid="publish-birthday">
                Publish now
              </Button>
            ) : (
              <Button onClick={() => goToStep(wizardSteps[Math.min(wizardSteps.length - 1, stepIndex + 1)]?.id ?? "preview")}>
                Continue
              </Button>
            )}
          </div>
        }
      >
        {step === "recipient" ? (
          <div className="grid gap-4">
            <Input
              label="Recipient name"
              value={config.recipient.name}
              onChange={(event) =>
                update((current) => ({
                  ...current,
                  recipient: { ...current.recipient, name: event.target.value },
                }), false)
              }
              data-testid="recipient-name"
            />
            <Input
              label="Nickname"
              value={config.recipient.nickname ?? ""}
              onChange={(event) =>
                update((current) => ({
                  ...current,
                  recipient: { ...current.recipient, nickname: event.target.value },
                }), false)
              }
            />
            <Input
              label="Birth date"
              type="date"
              value={config.recipient.birthDate ?? ""}
              onChange={(event) =>
                update((current) => ({
                  ...current,
                  recipient: { ...current.recipient, birthDate: event.target.value || undefined },
                }))
              }
            />
            <Toggle
              label="Show age on the reveal"
              checked={config.recipient.showAge}
              onChange={(checked) =>
                update((current) => ({
                  ...current,
                  recipient: { ...current.recipient, showAge: checked },
                }))
              }
            />
            <Input
              label="Pronouns"
              value={config.recipient.pronouns ?? ""}
              onChange={(event) =>
                update((current) => ({
                  ...current,
                  recipient: { ...current.recipient, pronouns: event.target.value || undefined },
                }), false)
              }
            />
            <Select
              label="Experience language"
              value={config.locale}
              onChange={(event) =>
                update((current) => ({
                  ...current,
                  locale: event.target.value as typeof current.locale,
                }))
              }
              options={[
                { value: "en", label: "English" },
                { value: "hi", label: "हिन्दी" },
              ]}
            />
            <Select
              label="Relationship"
              value={config.recipient.relationship}
              onChange={(event) =>
                update((current) => ({
                  ...current,
                  recipient: { ...current.recipient, relationship: event.target.value as typeof current.recipient.relationship },
                }))
              }
              options={[
                { value: "partner", label: "Partner" },
                { value: "friend", label: "Friend" },
                { value: "family", label: "Family" },
                { value: "colleague", label: "Colleague" },
                { value: "other", label: "Other" },
              ]}
            />
          </div>
        ) : null}

        {step === "theme" ? (
          <div className="grid gap-3 md:grid-cols-3">
            {themes.map((item) => (
              <ThemePreviewCard
                key={item.id}
                theme={item}
                selected={config.themeId === item.slug}
                onSelect={() => update((current) => ({ ...current, themeId: item.slug }))}
              />
            ))}
            {themes.find((item) => item.slug === config.themeId)?.premium && !plan.premiumThemes ? (
              <p className="md:col-span-3 text-sm text-[#6B6280]">
                This theme is Premium. Upgrade on the Preview & pay step before publishing.
              </p>
            ) : null}
            <div className="md:col-span-3 rounded-lg border border-[#E8E1F5] bg-white p-4">
              <Input
                label="Theme vibe"
                value={vibe}
                onChange={(event) => setVibe(event.target.value)}
                hint="AI composer only suggests existing catalog themes. You choose before it applies."
              />
              <Button
                className="mt-3"
                variant="secondary"
                type="button"
                onClick={() =>
                  void api
                    .suggestTheme({ relationship: config.recipient.relationship, vibe })
                    .then((result) => setThemeIdeas(result.suggestions))
                    .catch((error: unknown) => push(error instanceof Error ? error.message : "Composer failed", "error"))
                }
              >
                Suggest themes
              </Button>
              <div className="mt-3 flex flex-wrap gap-2">
                {themeIdeas.map((idea) => (
                  <Button
                    key={idea.slug}
                    variant="ghost"
                    type="button"
                    onClick={() => update((current) => ({ ...current, themeId: idea.slug }))}
                  >
                    Use {idea.name}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {step === "party" ? (
          <div className="space-y-4">
            <div className="grid gap-3 md:grid-cols-3">
              {cakeCatalog.map((cake) => (
                <button
                  key={cake.id}
                  type="button"
                  className="text-left"
                  onClick={() => update((current) => ({ ...current, cake: cake.defaultConfig }))}
                  data-testid={`cake-${cake.id}`}
                >
                  <CakeCard cake={cake} />
                </button>
              ))}
            </div>
            <Input
              label="Cake message"
              value={config.cake.message}
              maxLength={48}
              onChange={(event) =>
                update((current) => ({ ...current, cake: { ...current.cake, message: event.target.value } }), false)
              }
            />
            <Slider
              label="Balloons"
              value={((config.balloonCount - 6) / 4) * 100}
              onChange={(value) =>
                update((current) => ({ ...current, balloonCount: Math.min(10, Math.max(6, Math.round(6 + (value / 100) * 4))) }))
              }
            />
            <div className="grid gap-3 md:grid-cols-2">
              {partyCatalog.map((asset) => (
                <button
                  key={asset.id}
                  type="button"
                  onClick={() =>
                    update((current) => ({
                      ...current,
                      partyAssetIds: current.partyAssetIds.includes(asset.id)
                        ? current.partyAssetIds.filter((id) => id !== asset.id)
                        : [...current.partyAssetIds, asset.id],
                    }))
                  }
                >
                  <AssetCard asset={asset} />
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {step === "memories" ? (
          <div className="space-y-4">
            <label className="flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-[#D7CDEE] bg-lavender/40 px-4 text-center">
              <span className="font-semibold text-violet-900">Upload photos</span>
              <span className="text-sm text-[#6B6280]">
                Up to {plan.photos} images on {plan.name}. PNG/JPG/WebP, 8 MB each.
              </span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="sr-only"
                data-testid="photo-upload"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) void onUpload(file);
                }}
              />
            </label>
            <div className="grid gap-3 md:grid-cols-2">
              {config.memories.map((memory, index) => (
                <div key={memory.id} className="rounded-lg border border-[#E8E1F5] bg-white p-3">
                  {memory.url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={memory.url} alt="" className="mb-3 h-28 w-full rounded-md object-cover" />
                  ) : null}
                  <Input
                    label="Caption"
                    value={memory.caption}
                    onChange={(event) =>
                      update((current) => ({
                        ...current,
                        memories: current.memories.map((item, itemIndex) =>
                          itemIndex === index ? { ...item, caption: event.target.value } : item,
                        ),
                      }), false)
                    }
                  />
                  <Input
                    label="Timeline date"
                    type="date"
                    value={memory.date ?? ""}
                    onChange={(event) =>
                      update((current) => ({
                        ...current,
                        memories: current.memories.map((item, itemIndex) =>
                          itemIndex === index ? { ...item, date: event.target.value } : item,
                        ),
                      }))
                    }
                  />
                  <div className="mt-2 flex gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      disabled={index === 0}
                      onClick={() =>
                        update((current) => {
                          const next = [...current.memories];
                          const [item] = next.splice(index, 1);
                          if (item) next.splice(index - 1, 0, item);
                          return { ...current, memories: next };
                        })
                      }
                    >
                      Up
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      disabled={index === config.memories.length - 1}
                      onClick={() =>
                        update((current) => {
                          const next = [...current.memories];
                          const [item] = next.splice(index, 1);
                          if (item) next.splice(index + 1, 0, item);
                          return { ...current, memories: next };
                        })
                      }
                    >
                      Down
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="danger"
                      onClick={() =>
                        update((current) => ({
                          ...current,
                          memories: current.memories.filter((item) => item.id !== memory.id),
                        }))
                      }
                    >
                      Remove
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            <label className="flex min-h-24 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-[#D7CDEE] bg-white px-4 text-center">
              <span className="font-semibold text-violet-900">Video memories</span>
              <span className="text-sm text-[#6B6280]">
                {plan.videoMemories ? "MP4, WebM, or MOV up to 25 MB. A poster frame is stored locally." : "Premium entitlement. Upgrade to publish video memories."}
              </span>
              <input
                type="file"
                accept="video/mp4,video/webm,video/quicktime"
                className="sr-only"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) void onVideo(file);
                }}
              />
            </label>
            <label className="flex min-h-24 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-[#D7CDEE] bg-white px-4 text-center">
              <span className="font-semibold text-violet-900">Voice notes</span>
              <span className="text-sm text-[#6B6280]">
                {plan.voiceNotes ? "WebM, MP3, WAV, OGG, or M4A." : "Premium entitlement. Upgrade to publish voice notes."}
              </span>
              <input
                type="file"
                accept="audio/webm,audio/mpeg,audio/wav,audio/ogg,audio/mp4"
                className="sr-only"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) void onVoice(file);
                }}
              />
            </label>
            {config.voiceNotes.map((note) => (
              <div key={note.id} className="flex items-center justify-between gap-3 rounded-lg border border-[#E8E1F5] bg-white px-3 py-2">
                <p className="text-sm text-[#5C5670]">{note.title}</p>
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  onClick={() =>
                    update((current) => ({
                      ...current,
                      voiceNotes: current.voiceNotes.filter((item) => item.id !== note.id),
                    }))
                  }
                >
                  Remove
                </Button>
              </div>
            ))}
          </div>
        ) : null}

        {step === "message" ? (
          <div className="space-y-4">
            <label className="block space-y-1.5">
              <span className="text-sm font-semibold">Birthday letter</span>
              <textarea
                data-testid="letter-content"
                value={config.letter.content}
                maxLength={8000}
                onChange={(event) =>
                  update((current) => ({ ...current, letter: { ...current.letter, content: event.target.value } }), false)
                }
                className="min-h-40 w-full rounded-md border border-[#E4DDF4] p-3 text-sm outline-none focus:ring-2 focus:ring-primary/30"
              />
            </label>
            <Input
              label="Signature"
              value={config.letter.signature}
              onChange={(event) =>
                update((current) => ({ ...current, letter: { ...current.letter, signature: event.target.value } }), false)
              }
            />
            <Button
              type="button"
              variant="secondary"
              onClick={() =>
                void api
                  .draftLetter({
                    name: config.recipient.name,
                    relationship: config.recipient.relationship,
                    memories: config.memories.map((item) => item.caption || item.title),
                    tone: "warm",
                  })
                  .then((result) => setAiDraft(result.draft))
                  .catch((error: unknown) => push(error instanceof Error ? error.message : "Assistant failed", "error"))
              }
            >
              Suggest a letter
            </Button>
            {aiDraft ? (
              <div className="rounded-lg border border-[#E8E1F5] p-4">
                <p className="whitespace-pre-wrap text-sm">{aiDraft}</p>
                <Button
                  className="mt-3"
                  type="button"
                  onClick={() => {
                    update((current) => ({ ...current, letter: { ...current.letter, content: aiDraft } }));
                    setAiDraft(null);
                    push("Letter applied. You can still edit it.", "success");
                  }}
                >
                  Use this letter
                </Button>
              </div>
            ) : (
              <p className="text-sm text-[#6B6280]">The assistant never writes into the letter until you approve it.</p>
            )}
          </div>
        ) : null}

        {step === "audio" ? (
          <div className="space-y-4">
            <Select
              label="Background music"
              value={config.audio.trackId ?? ""}
              onChange={(event) =>
                update((current) => ({ ...current, audio: { ...current.audio, trackId: event.target.value } }))
              }
              options={musicCatalog.map((track) => ({ value: track.id, label: `${track.title} · ${track.artist}` }))}
            />
            <Slider
              label="Sound effects"
              value={config.audio.sfxLevel}
              onChange={(value) => update((current) => ({ ...current, audio: { ...current.audio, sfxLevel: value } }), false)}
            />
            <Toggle
              label="Start muted"
              checked={config.audio.mutedByDefault}
              onChange={(checked) => update((current) => ({ ...current, audio: { ...current.audio, mutedByDefault: checked } }))}
            />
          </div>
        ) : null}

        {step === "interactions" ? (
          <div className="space-y-3">
            <p className="text-sm text-[#6B6280]">
              Pack the little things they tap: balloons, candles, gift boxes, and skippable games. The letter still comes last.
            </p>
            <Toggle
              label="Balloon pop"
              checked={config.interactions.balloonPop}
              onChange={(checked) =>
                update((current) => ({ ...current, interactions: { ...current.interactions, balloonPop: checked } }))
              }
            />
            <Toggle
              label="Candles"
              checked={config.interactions.candles}
              onChange={(checked) =>
                update((current) => ({ ...current, interactions: { ...current.interactions, candles: checked } }))
              }
            />
            <Toggle
              label="Cake cut"
              checked={config.interactions.cakeCut}
              onChange={(checked) =>
                update((current) => ({ ...current, interactions: { ...current.interactions, cakeCut: checked } }))
              }
            />
            <Toggle
              label="Virtual gift boxes"
              checked={config.interactions.giftOpening}
              onChange={(checked) =>
                update((current) => ({ ...current, interactions: { ...current.interactions, giftOpening: checked } }))
              }
            />
            {config.interactions.giftOpening ? (
              <div className="space-y-3 rounded-lg border border-[#E8E1F5] p-4">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() =>
                    update((current) => ({
                      ...current,
                      gifts: [
                        ...current.gifts,
                        { id: crypto.randomUUID(), title: "A little gift", message: "Something just for you." },
                      ],
                    }))
                  }
                >
                  Add gift box
                </Button>
                {config.gifts.map((gift, index) => (
                  <div key={gift.id} className="grid gap-2">
                    <Input
                      label="Gift title"
                      value={gift.title}
                      onChange={(event) =>
                        update((current) => ({
                          ...current,
                          gifts: current.gifts.map((item, itemIndex) =>
                            itemIndex === index ? { ...item, title: event.target.value } : item,
                          ),
                        }), false)
                      }
                    />
                    <Input
                      label="Gift message"
                      value={gift.message}
                      onChange={(event) =>
                        update((current) => ({
                          ...current,
                          gifts: current.gifts.map((item, itemIndex) =>
                            itemIndex === index ? { ...item, message: event.target.value } : item,
                          ),
                        }), false)
                      }
                    />
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      onClick={() =>
                        update((current) => ({
                          ...current,
                          gifts: current.gifts.filter((item) => item.id !== gift.id),
                        }))
                      }
                    >
                      Remove gift
                    </Button>
                  </div>
                ))}
                {!plan.giftBoxes ? <p className="text-sm text-[#6B6280]">Publishing gift boxes requires Premium.</p> : null}
              </div>
            ) : null}
            <Toggle
              label="Quiz mini-game"
              checked={config.games.quiz.enabled}
              onChange={(checked) =>
                update((current) => ({
                  ...current,
                  interactions: { ...current.interactions, quiz: checked },
                  games: { ...current.games, quiz: { ...current.games.quiz, enabled: checked } },
                }))
              }
            />
            <Toggle
              label="Memory match"
              checked={config.games.memoryMatch.enabled}
              onChange={(checked) =>
                update((current) => ({
                  ...current,
                  games: { ...current.games, memoryMatch: { ...current.games.memoryMatch, enabled: checked } },
                }))
              }
            />
            <Toggle
              label="Scratch reveal"
              checked={config.games.scratchReveal.enabled}
              onChange={(checked) =>
                update((current) => ({
                  ...current,
                  interactions: { ...current.interactions, scratchReveal: checked },
                  games: {
                    ...current.games,
                    scratchReveal: {
                      ...current.games.scratchReveal,
                      enabled: checked,
                      message: current.games.scratchReveal.message || `Happy birthday, ${current.recipient.name}`,
                    },
                  },
                }))
              }
            />
            <Toggle
              label="Spin wheel"
              checked={config.games.spinWheel.enabled}
              onChange={(checked) =>
                update((current) => ({
                  ...current,
                  games: { ...current.games, spinWheel: { ...current.games.spinWheel, enabled: checked } },
                }))
              }
            />
            <p className="text-sm text-[#6B6280]">Mini-games are always skippable and never block the letter.</p>
            {config.games.quiz.enabled ? (
              <div className="space-y-3 rounded-lg border border-[#E8E1F5] p-4">
                <h3 className="font-semibold">Quiz questions</h3>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() =>
                    update((current) => ({
                      ...current,
                      games: {
                        ...current.games,
                        quiz: {
                          ...current.games.quiz,
                          questions: [
                            ...current.games.quiz.questions,
                            {
                              id: crypto.randomUUID(),
                              prompt: `A question about ${current.recipient.name || "them"}`,
                              options: ["Happy birthday", "Make a wish", "More cake", "Dance"],
                              answerIndex: 0,
                            },
                          ],
                        },
                      },
                    }))
                  }
                >
                  Add question
                </Button>
                {config.games.quiz.questions.map((question, index) => (
                  <div key={question.id} className="space-y-2">
                    <Input
                      label={`Question ${index + 1}`}
                      value={question.prompt}
                      onChange={(event) =>
                        update((current) => ({
                          ...current,
                          games: {
                            ...current.games,
                            quiz: {
                              ...current.games.quiz,
                              questions: current.games.quiz.questions.map((item, itemIndex) =>
                                itemIndex === index ? { ...item, prompt: event.target.value } : item,
                              ),
                            },
                          },
                        }), false)
                      }
                    />
                    <Input
                      label="Options (comma separated)"
                      value={question.options.join(", ")}
                      onChange={(event) =>
                        update((current) => ({
                          ...current,
                          games: {
                            ...current.games,
                            quiz: {
                              ...current.games.quiz,
                              questions: current.games.quiz.questions.map((item, itemIndex) =>
                                itemIndex === index
                                  ? {
                                      ...item,
                                      options: event.target.value.split(",").map((part) => part.trim()).filter(Boolean).slice(0, 4),
                                    }
                                  : item,
                              ),
                            },
                          },
                        }), false)
                      }
                    />
                  </div>
                ))}
              </div>
            ) : null}
            {config.games.scratchReveal.enabled ? (
              <Input
                label="Scratch reveal message"
                value={config.games.scratchReveal.message}
                onChange={(event) =>
                  update((current) => ({
                    ...current,
                    games: {
                      ...current.games,
                      scratchReveal: { ...current.games.scratchReveal, message: event.target.value },
                    },
                  }), false)
                }
              />
            ) : null}
            {config.games.memoryMatch.enabled ? (
              <Input
                label="Memory match tiles"
                value={config.games.memoryMatch.tiles.join(" ")}
                hint="Space-separated emoji or short words"
                onChange={(event) =>
                  update((current) => ({
                    ...current,
                    games: {
                      ...current.games,
                      memoryMatch: {
                        ...current.games.memoryMatch,
                        tiles: event.target.value.split(/\s+/).filter(Boolean).slice(0, 8),
                      },
                    },
                  }), false)
                }
              />
            ) : null}
            {config.games.spinWheel.enabled ? (
              <Input
                label="Spin wheel slices"
                value={config.games.spinWheel.slices.join(", ")}
                onChange={(event) =>
                  update((current) => ({
                    ...current,
                    games: {
                      ...current.games,
                      spinWheel: {
                        ...current.games.spinWheel,
                        slices: event.target.value.split(",").map((part) => part.trim()).filter(Boolean).slice(0, 8),
                      },
                    },
                  }), false)
                }
              />
            ) : null}
          </div>
        ) : null}

        {step === "privacy" ? (
          <div className="space-y-4">
            <Toggle
              label="Require a passcode"
              checked={config.privacy.passcodeEnabled}
              onChange={(checked) =>
                update((current) => ({ ...current, privacy: { ...current.privacy, passcodeEnabled: checked } }))
              }
            />
            {config.privacy.passcodeEnabled ? (
              <Input
                label="Passcode"
                value={passcode}
                onChange={(event) => setPasscode(event.target.value)}
                hint="Hashed on the server. Never stored in plaintext."
              />
            ) : null}
            <Toggle
              label="Allow sharing after the finale"
              checked={config.privacy.allowShare}
              onChange={(checked) =>
                update((current) => ({ ...current, privacy: { ...current.privacy, allowShare: checked } }))
              }
            />
            <Toggle
              label="Allow memory downloads"
              checked={config.privacy.allowDownload}
              onChange={(checked) =>
                update((current) => ({ ...current, privacy: { ...current.privacy, allowDownload: checked } }))
              }
            />
            <Input
              label="Expiry date"
              type="date"
              value={config.privacy.expiry ?? ""}
              onChange={(event) =>
                update((current) => ({
                  ...current,
                  privacy: { ...current.privacy, expiry: event.target.value || undefined },
                }))
              }
            />
            {!plan.passcode && config.privacy.passcodeEnabled ? (
              <p className="text-sm text-[#6B6280]">Passcode publishing is a Premium entitlement.</p>
            ) : null}
            <Toggle
              label="Reduced motion profile"
              checked={config.accessibility.reducedMotion}
              onChange={(checked) =>
                update((current) => ({
                  ...current,
                  accessibility: { ...current.accessibility, reducedMotion: checked },
                }))
              }
            />
            <Toggle
              label="High contrast"
              checked={config.accessibility.highContrast}
              onChange={(checked) =>
                update((current) => ({
                  ...current,
                  accessibility: { ...current.accessibility, highContrast: checked },
                }))
              }
            />
            <Select
              label="Text size"
              value={config.accessibility.textSize}
              onChange={(event) =>
                update((current) => ({
                  ...current,
                  accessibility: {
                    ...current.accessibility,
                    textSize: event.target.value as typeof current.accessibility.textSize,
                  },
                }))
              }
              options={[
                { value: "s", label: "Small" },
                { value: "m", label: "Medium" },
                { value: "l", label: "Large" },
              ]}
            />
            <Select
              label="Smart Performance Mode"
              value={config.performanceMode}
              onChange={(event) =>
                update((current) => ({
                  ...current,
                  performanceMode: event.target.value as typeof current.performanceMode,
                }))
              }
              options={[
                { value: "auto", label: "Auto" },
                { value: "high", label: "High effects" },
                { value: "low", label: "Low effects" },
              ]}
            />
          </div>
        ) : null}

        {step === "delivery" ? (
          <div className="space-y-4 rounded-lg border border-[#E8E1F5] bg-white p-5">
            <h2 className="font-display text-2xl text-violet-900">Delivery</h2>
            <p className="text-sm text-[#6B6280]">
              Schedule the go-live, invite collaborators, and set Creator Pro options. Preview and checkout are on the next step.
            </p>
            <Toggle
              label="Schedule delivery"
              checked={config.schedule.enabled}
              onChange={(checked) =>
                update((current) => ({ ...current, schedule: { ...current.schedule, enabled: checked } }))
              }
            />
            {config.schedule.enabled ? (
              <Input
                label="Go live at"
                type="datetime-local"
                value={config.schedule.scheduledAt?.slice(0, 16) ?? ""}
                onChange={(event) =>
                  update((current) => ({
                    ...current,
                    schedule: {
                      ...current.schedule,
                      enabled: true,
                      scheduledAt: event.target.value ? new Date(event.target.value).toISOString() : undefined,
                    },
                  }))
                }
              />
            ) : null}
            {!plan.scheduling && config.schedule.enabled ? (
              <p className="text-sm text-[#6B6280]">
                Scheduling is Premium. Upgrade on Preview & pay before publishing a future go-live.
              </p>
            ) : null}
            <div className="space-y-3 border-t border-[#E8E1F5] pt-4">
              <h3 className="font-semibold">Collaborators</h3>
              <Input
                label="Invite email"
                type="email"
                value={inviteEmail}
                onChange={(event) => setInviteEmail(event.target.value)}
              />
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  if (!birthday) return;
                  void api
                    .inviteCollaborator(birthday.id, inviteEmail)
                    .then((result) => setInviteUrl(result.inviteUrl))
                    .catch((error: unknown) => push(error instanceof Error ? error.message : "Invite failed", "error"));
                }}
              >
                Send invite
              </Button>
              {inviteUrl ? (
                <p className="break-all text-sm">
                  <a className="font-semibold text-primary" href={inviteUrl}>
                    Open local invite link
                  </a>
                </p>
              ) : null}
              {!plan.collaboration ? <p className="text-sm text-[#6B6280]">Collaboration is Premium.</p> : null}
            </div>
            <ProLaunchPanel
              birthdayId={birthday?.id}
              config={config}
              plan={plan}
              update={update}
              push={push}
            />
          </div>
        ) : null}

        {step === "preview" ? (
          <div className="space-y-4 rounded-lg border border-[#E8E1F5] bg-white p-5">
            <h2 className="font-display text-2xl text-violet-900">Preview & pay</h2>
            <p className="text-sm text-[#6B6280]">
              Walk through the gift as they will. After publish you get a WhatsApp link and a QR you can hide in a real box.
            </p>
            {birthday ? (
              <a className="inline-block font-semibold text-primary" href={`/create/preview?id=${birthday.id}`}>
                Open full experience preview
              </a>
            ) : null}
            <p className="text-sm text-[#5C5670]">
              Current plan: {plan.name}. Prices come from configuration, not this screen.
            </p>
            {needsUpgrade ? (
              <div className="space-y-2 rounded-md bg-lavender/50 p-4">
                <p className="text-sm text-violet-900">This draft uses paid features. Upgrade before publish, or turn those features off.</p>
                <div className="flex flex-wrap gap-2">
                  <Button type="button" variant="secondary" onClick={() => void upgrade("premium-birthday")}>
                    Upgrade to Premium Birthday
                  </Button>
                  <Button type="button" variant="secondary" onClick={() => void upgrade("creator-pro")}>
                    Upgrade to Creator Pro
                  </Button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-[#6B6280]">This account can publish the current draft.</p>
            )}
          </div>
        ) : null}
      </WizardShell>
    </div>
  );
}
