"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toggle } from "@/components/ui/toggle";
import { api } from "@/lib/api-client";
import type { BirthdayConfig } from "@/lib/validation/birthday-config";
import type { plans } from "@/config/plans";

type Plan = (typeof plans)[keyof typeof plans];

export function ProLaunchPanel({
  birthdayId,
  config,
  plan,
  update,
  push,
}: {
  birthdayId?: string;
  config: BirthdayConfig;
  plan: Plan;
  update: (recipe: (current: BirthdayConfig) => BirthdayConfig, persist?: boolean) => void;
  push: (message: string, tone?: "success" | "error" | "info") => void;
}) {
  const [templateName, setTemplateName] = useState("");
  const [host, setHost] = useState("");
  const [exportHref, setExportHref] = useState<string | null>(null);
  const [domains, setDomains] = useState<{ host: string; status: string; birthdayId: string | null }[]>([]);

  useEffect(() => {
    void api
      .listDomains()
      .then((result) =>
        setDomains(birthdayId ? result.domains.filter((item) => item.birthdayId === birthdayId) : result.domains),
      )
      .catch(() => undefined);
  }, [birthdayId]);

  return (
    <div className="space-y-4 border-t border-[#E8E1F5] pt-4">
      <h3 className="font-semibold">Creator Pro</h3>
      <Toggle
        label="Custom branding"
        checked={config.branding.enabled}
        onChange={(checked) =>
          update((current) => ({
            ...current,
            branding: { ...current.branding, enabled: checked },
          }))
        }
      />
      {config.branding.enabled ? (
        <div className="space-y-3">
          <Input
            label="Studio name"
            value={config.branding.studioName ?? ""}
            onChange={(event) =>
              update((current) => ({
                ...current,
                branding: { ...current.branding, studioName: event.target.value },
              }))
            }
          />
          <div className="grid gap-3 md:grid-cols-2">
            <Input
              label="Primary color"
              type="color"
              value={config.branding.primaryColor ?? "#6D28D9"}
              onChange={(event) =>
                update((current) => ({
                  ...current,
                  branding: { ...current.branding, primaryColor: event.target.value },
                }))
              }
            />
            <Input
              label="Accent color"
              type="color"
              value={config.branding.accentColor ?? "#E11D48"}
              onChange={(event) =>
                update((current) => ({
                  ...current,
                  branding: { ...current.branding, accentColor: event.target.value },
                }))
              }
            />
          </div>
          <Toggle
            label="Hide Velune mark"
            checked={config.branding.hidePlatformMark}
            onChange={(checked) =>
              update((current) => ({
                ...current,
                branding: { ...current.branding, hidePlatformMark: checked },
              }))
            }
          />
          <input
            type="file"
            accept="image/*"
            aria-label="Studio logo"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (!file || !birthdayId) return;
              void api
                .uploadPhoto(file, birthdayId)
                .then((result) =>
                  update((current) => ({
                    ...current,
                    branding: { ...current.branding, logoUrl: result.media.url },
                  })),
                )
                .catch((error: unknown) => push(error instanceof Error ? error.message : "Logo upload failed", "error"));
            }}
          />
        </div>
      ) : null}
      {!plan.customBranding && config.branding.enabled ? (
        <p className="text-sm text-[#6B6280]">Custom branding is Creator Pro. Upgrade before publishing.</p>
      ) : null}

      <Input label="Save as template" value={templateName} onChange={(event) => setTemplateName(event.target.value)} />
      <Button
        type="button"
        variant="secondary"
        disabled={!birthdayId}
        onClick={() => {
          if (!birthdayId) return;
          void api
            .saveTemplate(birthdayId, templateName)
            .then((result) => push(`Saved template ${result.template.name}`, "success"))
            .catch((error: unknown) => push(error instanceof Error ? error.message : "Template failed", "error"));
        }}
      >
        Save reusable template
      </Button>
      {!plan.templates ? <p className="text-sm text-[#6B6280]">Reusable templates are Creator Pro.</p> : null}

      <Input
        label="Custom domain"
        value={host}
        onChange={(event) => setHost(event.target.value)}
        hint="Maps a hostname to this birthday. Resolution happens on the Node host route."
      />
      <Button
        type="button"
        variant="secondary"
        disabled={!birthdayId}
        onClick={() => {
          if (!birthdayId) return;
          void api
            .attachDomain(birthdayId, host)
            .then((result) => {
              setDomains((current) => [
                ...current.filter((item) => item.host !== result.domain.host),
                { ...result.domain, birthdayId: birthdayId ?? null },
              ]);
              push(`Linked ${result.domain.host}`, "success");
            })
            .catch((error: unknown) => push(error instanceof Error ? error.message : "Domain failed", "error"));
        }}
      >
        Attach domain
      </Button>
      {domains.length > 0 ? (
        <ul className="text-sm text-[#5C5670]">
          {domains.map((domain) => (
            <li key={domain.host}>
              {domain.host} · {domain.status}
            </li>
          ))}
        </ul>
      ) : null}
      {!plan.customDomain ? <p className="text-sm text-[#6B6280]">Custom domains are Creator Pro.</p> : null}

      <Button
        type="button"
        disabled={!birthdayId}
        onClick={() => {
          if (!birthdayId) return;
          void api
            .exportBirthday(birthdayId)
            .then((result) => {
              const href = result.job.result && typeof result.job.result === "object" && "href" in result.job.result
                ? String(result.job.result.href)
                : null;
              setExportHref(href);
              push(`Export ${result.job.status}`, "success");
            })
            .catch((error: unknown) => push(error instanceof Error ? error.message : "Export failed", "error"));
        }}
      >
        Queue video export
      </Button>
      {exportHref ? (
        <p className="text-sm">
          <a className="font-semibold text-primary" href={exportHref}>
            Open local storyboard
          </a>
        </p>
      ) : null}
      {!plan.videoExport ? <p className="text-sm text-[#6B6280]">Video export is Creator Pro.</p> : null}
    </div>
  );
}
