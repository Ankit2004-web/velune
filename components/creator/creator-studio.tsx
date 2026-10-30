"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { WizardShell } from "@/components/creator/wizard-shell";
import { useBirthdayDraft } from "@/components/creator/use-birthday-draft";
import { CakeCard } from "@/components/party/cake-card";
import { CandleChooser } from "@/components/party/candle-chooser";
import { AssetCard } from "@/components/party/asset-card";
import { ThemePreviewCard } from "@/components/theme/theme-preview-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Toggle } from "@/components/ui/toggle";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/components/ui/toast";
import { cakeCatalog, findCatalogCake } from "@/config/cakes/catalog";
import { musicCatalog } from "@/config/music/catalog";
import { partyCatalog } from "@/config/party/catalog";
import { getPlan } from "@/config/plans";
import { wizardSteps } from "@/config/wizard-steps";
import { api, type SessionDto } from "@/lib/api-client";
import { listReadyThemes } from "@/lib/theme/resolver";
import { getThemeBySlug } from "@/config/themes/registry";
import { ProLaunchPanel } from "@/components/creator/pro-launch-panel";
import { LivePreview } from "@/components/creator/live-preview";
import { rememberPreview } from "@/lib/preview-handoff";
import { SendGift } from "@/components/creator/send-gift";
import { SongSearch } from "@/components/creator/song-search";
import { assertEntitlements } from "@/lib/entitlements";
import { withSyncedScenes } from "@/lib/experience-flow";

export function CreatorStudio({ initialId, initialStep }: { initialId?: string; initialStep?: string }) {
  const router = useRouter();
  const { push } = useToast();
  const themes = useMemo(() => listReadyThemes(), []);
  const draft = useBirthdayDraft(initialId);
  const { birthday, config, undo, redo, canUndo, canRedo, saveState, error, replaceBirthday } = draft;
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

  async function saveOntoCurrentAccount() {
    if (birthday) {
      try {
        return (await api.saveBirthday(birthday.id, config)).birthday;
      } catch (saveError) {
        const message = saveError instanceof Error ? saveError.message : "";
        if (!message.includes("do not own")) throw saveError;
      }
    }
    const created = await api.createBirthday();
    const saved = await api.saveBirthday(created.birthday.id, config);
    replaceBirthday(saved.birthday);
    const url = new URL(window.location.href);
    url.searchParams.delete("new");
    url.searchParams.set("id", saved.birthday.id);
    window.history.replaceState({}, "", url);
    return saved.birthday;
  }

  async function publish() {
    setPublishing(true);
    try {
      const saved = await saveOntoCurrentAccount();
      const result = await api.publishBirthday(saved.id, config.privacy.passcodeEnabled ? passcode : undefined);
      push("Published", "success");
      rememberPreview({ ...result.birthday, configuration: config, recipientName: config.recipient.name, themeId: config.themeId });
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
      <div className="studio-rise mb-6 flex flex-wrap items-center justify-between gap-3 rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_0%_0%,rgba(232,85,140,0.35),transparent_36%),linear-gradient(135deg,#2b1559,#140826)] px-6 py-6 text-white shadow-[0_24px_50px_-32px_rgba(43,21,89,0.8)]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose">Studio</p>
          <h1 className="mt-2 font-display text-4xl text-white">Creator Studio</h1>
          <p className="mt-1 text-sm text-lavender">Autosave, undo, and a live preview stay on through every step.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" className="text-white hover:bg-white/10" onClick={undo} disabled={!canUndo}>
            Undo
          </Button>
          <Button variant="ghost" className="text-white hover:bg-white/10" onClick={redo} disabled={!canRedo}>
            Redo
          </Button>
        </div>
      </div>
      {error ? <p className="mb-4 text-sm text-danger">{error}</p> : null}
      <WizardShell
        current={step}
        onStepSelect={(id) => goToStep(id as typeof step)}
        saveState={saveState}
        preview={theme ? <LivePreview config={config} theme={theme} /> : null}
        footer={
          <div className="flex justify-between gap-3">
            <Button
              variant="secondary"
              className="h-12 rounded-full border-[#E4D8F2] bg-white px-6 text-[#21102F]"
              onClick={() => goToStep(wizardSteps[Math.max(0, stepIndex - 1)]?.id ?? "recipient")}
              disabled={stepIndex === 0}
            >
              Back
            </Button>
            {step === "delivery" ? (
              <Button onClick={() => void publish()} loading={publishing} data-testid="publish-birthday">
                Publish now
              </Button>
            ) : (
              <Button
                className="h-12 rounded-full bg-[#F64F91] px-7 shadow-[0_16px_30px_-18px_rgba(246,79,145,0.85)] hover:bg-[#e04384]"
                onClick={() => goToStep(wizardSteps[Math.min(wizardSteps.length - 1, stepIndex + 1)]?.id ?? "delivery")}
              >
                Continue
              </Button>
            )}
          </div>
        }
      >
        {step === "recipient" ? (
          <div className="overflow-hidden rounded-[28px] border border-[#E4D8F2] bg-white shadow-[0_28px_60px_-36px_rgba(67,32,120,0.45)]">
            <div className="border-b border-white/10 bg-[radial-gradient(circle_at_12%_0%,rgba(246,79,145,0.42),transparent_36%),linear-gradient(145deg,#432078,#21102F)] px-6 py-7 text-[#FFF1D4] sm:px-8">
              <p className="text-xs tracking-[0.22em] text-[#F58AB8]">The person</p>
              <h2 className="mt-2 font-display text-4xl leading-none">Who opens this gift</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#C9BDD7]">
                Their name becomes the title of the night. The rest stays between the two of you.
              </p>
            </div>
            <div className="grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
              <div className="sm:col-span-2">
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
              </div>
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
                hint="The link shows a countdown until 12:00 AM on this birthday. After midnight, the surprise opens."
                value={config.recipient.birthDate ?? ""}
                onChange={(event) =>
                  update((current) => ({
                    ...current,
                    recipient: { ...current.recipient, birthDate: event.target.value || undefined },
                  }))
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
                    recipient: {
                      ...current.recipient,
                      relationship: event.target.value as typeof current.recipient.relationship,
                    },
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
              <div className="sm:col-span-2">
                <p className="text-[13px] font-medium tracking-wide text-[#21102F]">Pronouns</p>
                <p className="mt-1 text-xs leading-relaxed text-[#6B6280]">
                  How you refer to them instead of repeating their name — she/her, he/him, or they/them. Optional, and saved privately with the gift.
                </p>
                <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Pronouns">
                  {["she/her", "he/him", "they/them"].map((choice) => {
                    const selected = config.recipient.pronouns === choice;
                    return (
                      <button
                        key={choice}
                        type="button"
                        aria-pressed={selected}
                        onClick={() =>
                          update((current) => ({
                            ...current,
                            recipient: { ...current.recipient, pronouns: selected ? undefined : choice },
                          }), false)
                        }
                        className={
                          selected
                            ? "h-10 rounded-full bg-[#F64F91] px-4 text-sm text-white"
                            : "h-10 rounded-full border border-[#E4D8F2] bg-white px-4 text-sm text-[#21102F] transition hover:border-[#F64F91]"
                        }
                      >
                        {choice}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-4">
                  <Input
                    label="Or write your own"
                    value={
                      ["she/her", "he/him", "they/them"].includes(config.recipient.pronouns ?? "")
                        ? ""
                        : (config.recipient.pronouns ?? "")
                    }
                    maxLength={20}
                    onChange={(event) =>
                      update((current) => ({
                        ...current,
                        recipient: { ...current.recipient, pronouns: event.target.value || undefined },
                      }), false)
                    }
                  />
                </div>
              </div>
              <div className="sm:col-span-2">
                <Toggle
                  label="Show age on the reveal"
                  hint="Their age appears once, when their name arrives. Leave this off to keep the night undated."
                  checked={config.recipient.showAge}
                  onChange={(checked) =>
                    update((current) => ({
                      ...current,
                      recipient: { ...current.recipient, showAge: checked },
                    }))
                  }
                />
              </div>
            </div>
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
          <div className="overflow-hidden rounded-[28px] border border-[#E4D8F2] bg-white shadow-[0_28px_60px_-36px_rgba(67,32,120,0.45)]">
            <div className="border-b border-white/10 bg-[radial-gradient(circle_at_12%_0%,rgba(246,79,145,0.42),transparent_36%),linear-gradient(145deg,#432078,#21102F)] px-6 py-7 text-[#FFF1D4] sm:px-8">
              <p className="text-xs tracking-[0.22em] text-[#F58AB8]">A little sweetness</p>
              <h2 className="mt-2 font-display text-4xl leading-none">Choose your perfect cake</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#C9BDD7]">
                Every celebration deserves something unforgettable.
              </p>
            </div>
            <div className="space-y-8 p-6 sm:p-8">
              {(() => {
                const hero = findCatalogCake(config.cake);
                const shown = hero ?? cakeCatalog[0];
                return (
                  <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(220px,0.85fr)]">
                    <div className="overflow-hidden rounded-[28px] bg-[#10091F]">
                      <img src={shown.image} alt={shown.alt} className="aspect-square w-full object-cover" />
                    </div>
                    <div>
                      <p className="text-xs tracking-[0.18em] text-[#F64F91]">{hero ? hero.origin : "The patisserie"}</p>
                      <h3 className="mt-2 font-display text-4xl leading-tight text-[#10091F]">{hero ? hero.name : shown.name}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#6B6280]">{hero ? hero.description : shown.description}</p>
                      <p className="mt-4 text-sm font-medium text-[#21102F]">
                        {hero ? "In the gift. The candles are blown on this cake." : "Tap a cake to pack it. The candles are blown on the one you choose."}
                      </p>
                    </div>
                  </div>
                );
              })()}
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {cakeCatalog.map((cake) => {
                  const chosen = findCatalogCake(config.cake)?.id === cake.id;
                  return (
                    <button
                      key={cake.id}
                      type="button"
                      className="rounded-[24px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F64F91]"
                      aria-pressed={chosen}
                      onClick={() => update((current) => ({ ...current, cake: cake.defaultConfig }))}
                      data-testid={`cake-${cake.id}`}
                    >
                      <CakeCard cake={cake} selected={chosen} />
                    </button>
                  );
                })}
              </div>
              <CandleChooser
                value={config.candleLook}
                onSelect={(id) => update((current) => ({ ...current, candleLook: id }))}
              />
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
                valueLabel={String(config.balloonCount)}
                value={((config.balloonCount - 6) / 4) * 100}
                onChange={(value) =>
                  update((current) => ({
                    ...current,
                    balloonCount: Math.min(10, Math.max(6, Math.round(6 + (value / 100) * 4))),
                  }))
                }
              />
              <div>
                <h3 className="font-display text-2xl text-[#10091F]">In the room</h3>
                <p className="mt-1 text-sm text-[#6B6280]">Add only what belongs in their night.</p>
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {partyCatalog.map((asset) => {
                    const chosen = config.partyAssetIds.includes(asset.id);
                    return (
                      <button
                        key={asset.id}
                        type="button"
                        className="h-full rounded-[24px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F64F91]"
                        aria-pressed={chosen}
                        onClick={() =>
                          update((current) => ({
                            ...current,
                            partyAssetIds: current.partyAssetIds.includes(asset.id)
                              ? current.partyAssetIds.filter((id) => id !== asset.id)
                              : [...current.partyAssetIds, asset.id],
                          }))
                        }
                      >
                        <AssetCard asset={asset} selected={chosen} />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {step === "memories" ? (
          <div className="overflow-hidden rounded-[28px] border border-[#E4D8F2] bg-white shadow-[0_28px_60px_-36px_rgba(67,32,120,0.45)]">
            <div className="border-b border-white/10 bg-[radial-gradient(circle_at_12%_0%,rgba(246,79,145,0.42),transparent_36%),linear-gradient(145deg,#432078,#21102F)] px-6 py-7 text-[#FFF1D4] sm:px-8">
              <p className="text-xs tracking-[0.22em] text-[#F58AB8]">The album</p>
              <h2 className="mt-2 font-display text-4xl leading-none">Memories</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#C9BDD7]">
                {config.memories.length} of {plan.photos} on {plan.name}. They open in this order.
              </p>
            </div>
            <div className="space-y-6 p-6 sm:p-8">
              <label className="flex cursor-pointer flex-col gap-4 rounded-[24px] border border-[#E4D8F2] bg-[#F7F4FC] px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
                <span>
                  <span className="block font-display text-2xl text-[#10091F]">Add a photo</span>
                  <span className="mt-1 block text-sm text-[#6B6280]">PNG, JPG, or WebP, up to 8 MB.</span>
                </span>
                <span className="inline-flex h-11 items-center justify-center rounded-full bg-[#F64F91] px-5 text-sm font-semibold text-white">Upload</span>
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
              {config.memories.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2">
                  {config.memories.map((memory, index) => (
                    <article key={memory.id} className="overflow-hidden rounded-[24px] border border-[#E4D8F2]">
                      <div className="aspect-[4/3] bg-[#10091F]">
                        {memory.kind === "video" ? (
                          memory.posterUrl || memory.mediaId ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={memory.mediaId ? `/api/media/file/${memory.mediaId}-poster` : memory.posterUrl}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center text-sm text-[#FFF1D4]">Video</div>
                          )
                        ) : memory.url || memory.mediaId ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={memory.mediaId ? `/api/media/file/${memory.mediaId}` : memory.url} alt="" className="h-full w-full object-cover" />
                        ) : null}
                      </div>
                      <div className="space-y-3 p-4">
                        <p className="text-xs tracking-[0.16em] text-[#8B63C7]">
                          {memory.kind === "video" ? "Video" : "Photo"} {index + 1}
                        </p>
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
                        <div className="flex flex-wrap gap-2">
                          <Button
                            type="button"
                            size="sm"
                            variant="secondary"
                            className="rounded-full"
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
                            className="rounded-full"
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
                            className="rounded-full"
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
                    </article>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#6B6280]">No photos yet. The first one you add becomes the start of their night.</p>
              )}
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="flex cursor-pointer flex-col justify-between gap-3 rounded-[24px] border border-[#E4D8F2] bg-[#F7F4FC] px-5 py-4">
                  <span>
                    <span className="block font-display text-2xl text-[#10091F]">Video</span>
                    <span className="mt-1 block text-sm leading-relaxed text-[#6B6280]">
                      {plan.videoMemories ? "MP4, WebM, or MOV, up to 25 MB." : "Premium. Upgrade to publish a video memory."}
                    </span>
                  </span>
                  <span className="inline-flex h-8 w-fit items-center rounded-full bg-white px-3 text-xs font-medium text-[#432078]">
                    {plan.videoMemories ? "Add" : "Premium"}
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
                <label className="flex cursor-pointer flex-col justify-between gap-3 rounded-[24px] border border-[#E4D8F2] bg-[#F7F4FC] px-5 py-4">
                  <span>
                    <span className="block font-display text-2xl text-[#10091F]">Voice</span>
                    <span className="mt-1 block text-sm leading-relaxed text-[#6B6280]">
                      {plan.voiceNotes ? "WebM, MP3, WAV, OGG, or M4A." : "Premium. Upgrade to publish a voice note."}
                    </span>
                  </span>
                  <span className="inline-flex h-8 w-fit items-center rounded-full bg-white px-3 text-xs font-medium text-[#432078]">
                    {plan.voiceNotes ? "Add" : "Premium"}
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
              </div>
              {config.voiceNotes.length > 0 ? (
                <div className="space-y-2">
                  {config.voiceNotes.map((note) => (
                    <div key={note.id} className="flex items-center justify-between gap-3 rounded-[20px] border border-[#E4D8F2] px-4 py-3">
                      <p className="min-w-0 truncate text-sm text-[#21102F]">{note.title}</p>
                      <Button
                        type="button"
                        size="sm"
                        variant="secondary"
                        className="rounded-full"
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
            </div>
          </div>
        ) : null}

        {step === "message" ? (
          <div className="overflow-hidden rounded-[28px] border border-[#E4D8F2] bg-white shadow-[0_28px_60px_-36px_rgba(67,32,120,0.45)]">
            <div className="border-b border-white/10 bg-[radial-gradient(circle_at_12%_0%,rgba(246,79,145,0.42),transparent_36%),linear-gradient(145deg,#432078,#21102F)] px-6 py-7 text-[#FFF1D4] sm:px-8">
              <p className="text-xs tracking-[0.22em] text-[#F58AB8]">The letter</p>
              <h2 className="mt-2 font-display text-4xl leading-none">What you write</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#C9BDD7]">
                This is the last page they read. Your words stay as you leave them.
              </p>
            </div>
            <div className="space-y-5 p-6 sm:p-8">
              <label className="block">
                <span className="text-sm font-medium text-[#21102F]">Birthday letter</span>
                <textarea
                  data-testid="letter-content"
                  value={config.letter.content}
                  maxLength={8000}
                  placeholder="Write what you want them to read."
                  onChange={(event) =>
                    update((current) => ({ ...current, letter: { ...current.letter, content: event.target.value } }), false)
                  }
                  className="mt-2 min-h-56 w-full rounded-[24px] border border-[#E4D8F2] bg-[#FFFCF8] px-5 py-4 font-display text-lg leading-8 text-[#21102F] outline-none placeholder:text-[#C9BDD7] focus:border-[#F64F91] focus:ring-2 focus:ring-[#F64F91]/30"
                />
                <span className="mt-2 block text-xs text-[#8B63C7]">{config.letter.content.length} / 8000</span>
              </label>
              <Input
                label="Signature"
                value={config.letter.signature}
                onChange={(event) =>
                  update((current) => ({ ...current, letter: { ...current.letter, signature: event.target.value } }), false)
                }
              />
              <div className="flex flex-col gap-3 rounded-[24px] border border-[#E4D8F2] bg-[#F7F4FC] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm leading-relaxed text-[#6B6280]">
                  {aiDraft ? "Read the suggestion, then keep it only if you want it in the letter." : "The assistant never writes into the letter until you approve it."}
                </p>
                <Button
                  type="button"
                  variant="secondary"
                  className="h-11 shrink-0 rounded-full border-[#E4D8F2] px-5"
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
              </div>
              {aiDraft ? (
                <div className="rounded-[24px] border border-[#E4D8F2] bg-[#FFFCF8] px-5 py-5">
                  <p className="text-xs tracking-[0.16em] text-[#8B63C7]">Suggestion</p>
                  <p className="mt-3 whitespace-pre-wrap font-display text-lg leading-8 text-[#21102F]">{aiDraft}</p>
                  <Button
                    className="mt-4 h-11 rounded-full bg-[#F64F91] px-5 hover:bg-[#e04384]"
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
              ) : null}
            </div>
          </div>
        ) : null}

        {step === "audio" ? (
          <div className="overflow-hidden rounded-[28px] border border-[#E4D8F2] bg-white shadow-[0_28px_60px_-36px_rgba(67,32,120,0.45)]">
            <div className="border-b border-white/10 bg-[radial-gradient(circle_at_12%_0%,rgba(246,79,145,0.42),transparent_36%),linear-gradient(145deg,#432078,#21102F)] px-6 py-7 text-[#FFF1D4] sm:px-8">
              <p className="text-xs tracking-[0.22em] text-[#F58AB8]">The sound</p>
              <h2 className="mt-2 font-display text-4xl leading-none">Audio</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#C9BDD7]">
                Choose the song by name. Nothing plays until someone presses play.
              </p>
            </div>
            <div className="space-y-6 p-6 sm:p-8">
              <SongSearch
                selected={{
                  id: config.audio.trackId,
                  title:
                    config.audio.songTitle ??
                    musicCatalog.find((track) => track.id === config.audio.trackId)?.title,
                  artist: config.audio.songArtist ?? musicCatalog.find((track) => track.id === config.audio.trackId)?.artist,
                  art: config.audio.songArt,
                  preview: config.audio.songPreview,
                }}
                onSelect={(song) =>
                  update((current) => ({
                    ...current,
                    audio: {
                      ...current.audio,
                      trackId: song.id,
                      songTitle: song.title,
                      songArtist: song.artist,
                      songArt: song.art,
                      songPreview: song.preview,
                    },
                  }))
                }
              />
              <Slider
                label="Sound effects"
                value={config.audio.sfxLevel}
                onChange={(value) => update((current) => ({ ...current, audio: { ...current.audio, sfxLevel: value } }), false)}
              />
              <Toggle
                label="Start muted"
                hint="The song waits until they press play."
                checked={config.audio.mutedByDefault}
                onChange={(checked) => update((current) => ({ ...current, audio: { ...current.audio, mutedByDefault: checked } }))}
              />
            </div>
          </div>
        ) : null}

        {step === "interactions" ? (
          <div className="overflow-hidden rounded-[28px] border border-[#E4D8F2] bg-white shadow-[0_28px_60px_-36px_rgba(67,32,120,0.45)]">
            <div className="border-b border-white/10 bg-[radial-gradient(circle_at_12%_0%,rgba(246,79,145,0.42),transparent_36%),linear-gradient(145deg,#432078,#21102F)] px-6 py-7 text-[#FFF1D4] sm:px-8">
              <p className="text-xs tracking-[0.22em] text-[#F58AB8]">The night</p>
              <h2 className="mt-2 font-display text-4xl leading-none">Surprises</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#C9BDD7]">
                Balloons, candles, a gift, and games they can skip. The letter still comes last.
              </p>
            </div>
            <div className="space-y-8 p-6 sm:p-8">
            <section className="space-y-3">
              <div>
                <h3 className="font-display text-2xl text-[#10091F]">What they tap</h3>
                <p className="mt-1 text-sm text-[#6B6280]">Each one is a moment in the night. Turn off anything that does not belong.</p>
              </div>
            <Toggle
              label="Balloon pop"
              hint="A room of balloons before the cake."
              checked={config.interactions.balloonPop}
              onChange={(checked) =>
                update((current) => ({ ...current, interactions: { ...current.interactions, balloonPop: checked } }))
              }
            />
            <Toggle
              label="Candles"
              hint="Five candles, and a breath to blow them out."
              checked={config.interactions.candles}
              onChange={(checked) =>
                update((current) => ({ ...current, interactions: { ...current.interactions, candles: checked } }))
              }
            />
            <Toggle
              label="Cake cut"
              hint="The knife, then the first slice."
              checked={config.interactions.cakeCut}
              onChange={(checked) =>
                update((current) => ({ ...current, interactions: { ...current.interactions, cakeCut: checked } }))
              }
            />
            <Toggle
              label="Virtual gift boxes"
              hint="A box they open before the letter."
              checked={config.interactions.giftOpening}
              onChange={(checked) =>
                update((current) => ({ ...current, interactions: { ...current.interactions, giftOpening: checked } }))
              }
            />
            {config.interactions.giftOpening ? (
              <div className="space-y-3 rounded-[24px] border border-[#E4D8F2] bg-[#FFFCF8] p-5">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-xs tracking-[0.16em] text-[#8B63C7]">Inside the box</p>
                    <p className="mt-1 font-display text-2xl text-[#10091F]">
                      {config.gifts.length === 0
                        ? "No gifts yet"
                        : config.gifts.length === 1
                          ? "1 gift"
                          : `${config.gifts.length} gifts`}
                    </p>
                  </div>
                <Button
                  type="button"
                  variant="secondary"
                  className="h-11 rounded-full px-5"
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
                </div>
                {config.gifts.map((gift, index) => (
                  <div key={gift.id} className="grid gap-3 rounded-[20px] border border-[#E4D8F2] bg-white p-4">
                    <p className="text-xs tracking-[0.16em] text-[#8B63C7]">Gift {index + 1}</p>
                    <Input
                      id={`gift-title-${gift.id}`}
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
                      id={`gift-message-${gift.id}`}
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
                      variant="danger"
                      className="w-fit rounded-full"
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
                {!plan.giftBoxes ? (
                  <p className="rounded-2xl bg-[#F7F4FC] px-4 py-3 text-sm text-[#432078]">Publishing gift boxes requires Premium.</p>
                ) : null}
              </div>
            ) : null}
            </section>
            <section className="space-y-3">
              <div>
                <h3 className="font-display text-2xl text-[#10091F]">Games they can skip</h3>
                <p className="mt-1 text-sm text-[#6B6280]">Mini-games are always skippable and never block the letter.</p>
              </div>
            <Toggle
              label="Quiz mini-game"
              hint="A few questions, with one right answer."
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
              hint="Pairs they turn over."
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
              hint="A hidden line they scratch open."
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
              hint="A wheel of short wishes."
              checked={config.games.spinWheel.enabled}
              onChange={(checked) =>
                update((current) => ({
                  ...current,
                  games: { ...current.games, spinWheel: { ...current.games.spinWheel, enabled: checked } },
                }))
              }
            />
            {config.games.quiz.enabled ? (
              <div className="space-y-3 rounded-[24px] border border-[#E4D8F2] bg-[#FFFCF8] p-5">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-xs tracking-[0.16em] text-[#8B63C7]">The quiz</p>
                    <h3 className="mt-1 font-display text-2xl text-[#10091F]">Questions</h3>
                  </div>
                <Button
                  type="button"
                  variant="secondary"
                  className="h-11 rounded-full px-5"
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
                </div>
                {config.games.quiz.questions.map((question, index) => (
                  <div key={question.id} className="space-y-3 rounded-[20px] border border-[#E4D8F2] bg-white p-4">
                    <Input
                      id={`quiz-prompt-${question.id}`}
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
                      id={`quiz-options-${question.id}`}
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
              <div className="rounded-[24px] border border-[#E4D8F2] bg-[#FFFCF8] p-5">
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
              </div>
            ) : null}
            {config.games.memoryMatch.enabled ? (
              <div className="rounded-[24px] border border-[#E4D8F2] bg-[#FFFCF8] p-5">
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
              </div>
            ) : null}
            {config.games.spinWheel.enabled ? (
              <div className="rounded-[24px] border border-[#E4D8F2] bg-[#FFFCF8] p-5">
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
              </div>
            ) : null}
            </section>
            </div>
          </div>
        ) : null}

        {step === "privacy" ? (
          <div className="overflow-hidden rounded-[28px] border border-[#E4D8F2] bg-white shadow-[0_28px_60px_-36px_rgba(67,32,120,0.45)]">
            <div className="border-b border-white/10 bg-[radial-gradient(circle_at_12%_0%,rgba(246,79,145,0.42),transparent_36%),linear-gradient(145deg,#432078,#21102F)] px-6 py-7 text-[#FFF1D4] sm:px-8">
              <p className="text-xs tracking-[0.22em] text-[#F58AB8]">The lock</p>
              <h2 className="mt-2 font-display text-4xl leading-none">Privacy</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#C9BDD7]">
                Decide who can open the night, and how gently it plays.
              </p>
            </div>
            <div className="space-y-8 p-6 sm:p-8">
              <section className="space-y-3">
                <div>
                  <h3 className="font-display text-2xl text-[#10091F]">Who can open it</h3>
                  <p className="mt-1 text-sm text-[#6B6280]">The link stays private. These choices decide what happens after they arrive.</p>
                </div>
                <Toggle
                  label="Require a passcode"
                  hint="They enter it before the night begins."
                  checked={config.privacy.passcodeEnabled}
                  onChange={(checked) =>
                    update((current) => ({ ...current, privacy: { ...current.privacy, passcodeEnabled: checked } }))
                  }
                />
                {config.privacy.passcodeEnabled ? (
                  <div className="rounded-[24px] border border-[#E4D8F2] bg-[#FFFCF8] p-5">
                    <Input
                      label="Passcode"
                      value={passcode}
                      onChange={(event) => setPasscode(event.target.value)}
                      hint="Hashed on the server. Never stored in plaintext."
                    />
                    {!plan.passcode ? (
                      <p className="mt-3 rounded-2xl bg-[#F7F4FC] px-4 py-3 text-sm text-[#432078]">
                        Passcode publishing is a Premium entitlement.
                      </p>
                    ) : null}
                  </div>
                ) : null}
                <Toggle
                  label="Allow sharing after the finale"
                  hint="They can pass the link on once the letter is read."
                  checked={config.privacy.allowShare}
                  onChange={(checked) =>
                    update((current) => ({ ...current, privacy: { ...current.privacy, allowShare: checked } }))
                  }
                />
                <Toggle
                  label="Allow memory downloads"
                  hint="They can save the photos from the night."
                  checked={config.privacy.allowDownload}
                  onChange={(checked) =>
                    update((current) => ({ ...current, privacy: { ...current.privacy, allowDownload: checked } }))
                  }
                />
                <div className="rounded-[24px] border border-[#E4D8F2] bg-[#FFFCF8] p-5">
                  <Input
                    label="Expiry date"
                    type="date"
                    value={config.privacy.expiry ?? ""}
                    hint="After this day, the link closes."
                    onChange={(event) =>
                      update((current) => ({
                        ...current,
                        privacy: { ...current.privacy, expiry: event.target.value || undefined },
                      }))
                    }
                  />
                </div>
              </section>
              <section className="space-y-3">
                <div>
                  <h3 className="font-display text-2xl text-[#10091F]">How it plays</h3>
                  <p className="mt-1 text-sm text-[#6B6280]">Comfort settings for the person opening the gift.</p>
                </div>
                <Toggle
                  label="Reduced motion profile"
                  hint="Quieter motion, for anyone who needs it."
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
                  hint="Stronger type against the night."
                  checked={config.accessibility.highContrast}
                  onChange={(checked) =>
                    update((current) => ({
                      ...current,
                      accessibility: { ...current.accessibility, highContrast: checked },
                    }))
                  }
                />
                <div className="grid gap-4 rounded-[24px] border border-[#E4D8F2] bg-[#FFFCF8] p-5 sm:grid-cols-2">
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
              </section>
            </div>
          </div>
        ) : null}

        {step === "delivery" ? (
          <div className="overflow-hidden rounded-[28px] border border-[#E4D8F2] bg-white shadow-[0_28px_60px_-36px_rgba(67,32,120,0.45)]">
            <div className="border-b border-white/10 bg-[radial-gradient(circle_at_12%_0%,rgba(246,79,145,0.42),transparent_36%),linear-gradient(145deg,#432078,#21102F)] px-6 py-7 text-[#FFF1D4] sm:px-8">
              <p className="text-xs tracking-[0.22em] text-[#F58AB8]">The send</p>
              <h2 className="mt-2 font-display text-4xl leading-none">Delivery</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#C9BDD7]">
                A link and a QR code. Send either one, or open Gmail with the note already written.
              </p>
            </div>
            <div className="space-y-8 p-6 sm:p-8">
              <SendGift
                sharePath={birthday?.sharePath}
                recipientName={config.recipient.name}
                published={birthday?.status === "PUBLISHED" || birthday?.status === "SCHEDULED"}
              />
              <details className="rounded-[24px] border border-[#E4D8F2] bg-[#F7F4FC] px-5 py-4">
                <summary className="cursor-pointer text-sm font-medium text-[#21102F]">Schedule, collaborators, and Creator Pro</summary>
                <div className="mt-4 space-y-4">
                  <Toggle
                    label="Schedule delivery"
                    hint="The link waits until this time."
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
                    <p className="rounded-2xl bg-white px-4 py-3 text-sm text-[#432078]">
                      Scheduling is Premium. Upgrade on Preview & pay before publishing a future go-live.
                    </p>
                  ) : null}
                  <div className="space-y-3 border-t border-[#E4D8F2] pt-4">
                    <h3 className="font-display text-2xl text-[#10091F]">Collaborators</h3>
                    <Input
                      label="Invite email"
                      type="email"
                      value={inviteEmail}
                      onChange={(event) => setInviteEmail(event.target.value)}
                    />
                    <Button
                      type="button"
                      variant="secondary"
                      className="h-11 rounded-full px-5"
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
                        <a className="font-semibold text-[#F64F91]" href={inviteUrl}>
                          Open local invite link
                        </a>
                      </p>
                    ) : null}
                    {!plan.collaboration ? (
                      <p className="rounded-2xl bg-white px-4 py-3 text-sm text-[#432078]">Collaboration is Premium.</p>
                    ) : null}
                  </div>
                  <ProLaunchPanel birthdayId={birthday?.id} config={config} plan={plan} update={update} push={push} />
                </div>
              </details>
            </div>
          </div>
        ) : null}

        {step === "preview" ? (
          <div className="space-y-4 rounded-lg border border-[#E8E1F5] bg-white p-5">
            <h2 className="font-display text-2xl text-violet-900">Preview & pay</h2>
            <p className="text-sm text-[#6B6280]">
              Walk through the gift as they will. After publish you get a WhatsApp link and a QR you can hide in a real box.
            </p>
            {birthday ? (
              <a
                className="inline-block font-semibold text-primary"
                href={`/create/preview?id=${birthday.id}`}
                onClick={() =>
                  rememberPreview({
                    ...birthday,
                    configuration: config,
                    recipientName: config.recipient.name,
                    themeId: config.themeId,
                  })
                }
              >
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
