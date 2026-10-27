"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PageShell } from "@/components/layout/page-shell";
import { PageIntro } from "@/components/marketing/page-intro";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { api, type BirthdayDto, type SessionDto } from "@/lib/api-client";
import { formatPlanPrice, getPlan } from "@/config/plans";

export default function DashboardPage() {
  const [birthdays, setBirthdays] = useState<BirthdayDto[]>([]);
  const [session, setSession] = useState<SessionDto | null>(null);
  const [funnel, setFunnel] = useState<{ created: number; published: number; viewed: number; reacted: number } | null>(
    null,
  );
  const [templates, setTemplates] = useState<{ id: string; name: string }[]>([]);

  useEffect(() => {
    void api.listBirthdays().then((result) => setBirthdays(result.birthdays));
    void api.getSession().then((result) => setSession(result.user));
    void api
      .getAnalytics()
      .then((result) => setFunnel(result.analytics.funnel))
      .catch(() => undefined);
    void api
      .listTemplates()
      .then((result) => setTemplates(result.templates))
      .catch(() => undefined);
  }, []);

  const plan = getPlan(session?.plan ?? "free");

  return (
    <PageShell tone="night">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <PageIntro
          eyebrow="Studio"
          title="Dashboard"
          tone="night"
          body={
            session?.isGuest
              ? "You are on a guest session. Sign in to keep drafts across devices."
              : `Signed in${session?.email ? ` as ${session.email}` : ""}.`
          }
        />
        <div className="flex gap-3">
          {session?.isGuest ? (
            <Link href="/login" className="text-sm font-semibold text-[#F58AB8]">
              Sign in
            </Link>
          ) : null}
          <Link href="/pricing" className="text-sm font-semibold text-[#F58AB8]">
            {plan.id === "free" ? "Upgrade" : "Manage plan"}
          </Link>
        </div>
      </div>

      <Card className="studio-card mt-8 flex flex-wrap items-center justify-between gap-3 rounded-[28px] bg-violet-900 text-white">
        <div>
          <p className="text-sm text-lavender">Current plan</p>
          <p className="font-display text-3xl text-white">{plan.name}</p>
        </div>
        <p className="text-sm text-lavender">
          {plan.photos} photos · {formatPlanPrice(plan.id)} · {plan.scheduling ? "scheduling on" : "no scheduling"}
        </p>
      </Card>

      {funnel ? (
        <div className="mt-5 grid gap-4 md:grid-cols-4">
          {(
            [
              ["Created", funnel.created],
              ["Published", funnel.published],
              ["Views", funnel.viewed],
              ["Reactions", funnel.reacted],
            ] as const
          ).map(([label, value]) => (
            <Card key={label} className="studio-card rounded-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6B6280]">{label}</p>
              <p className="mt-2 font-display text-4xl text-violet-900">{value}</p>
            </Card>
          ))}
        </div>
      ) : null}

      {templates.length > 0 ? (
        <div className="mt-8">
          <h2 className="font-display text-2xl text-[#FFF1D4]">Templates</h2>
          <div className="mt-3 grid gap-3">
            {templates.map((template) => (
              <Card key={template.id} className="flex items-center justify-between gap-3">
                <p className="font-semibold">{template.name}</p>
                <button
                  type="button"
                  className="text-sm font-semibold text-primary"
                  onClick={() =>
                    void api.useTemplate(template.id).then((result) => {
                      window.location.href = `/create?id=${result.birthday.id}`;
                    })
                  }
                >
                  Use template
                </button>
              </Card>
            ))}
          </div>
        </div>
      ) : null}

      <div className="mt-8 grid gap-4">
        {birthdays.map((item) => (
          <Card key={item.id} className="studio-card flex flex-wrap items-center justify-between gap-3 rounded-2xl">
            <div>
              <h2 className="font-semibold">{item.recipientName || "Untitled"}</h2>
              <p className="text-sm text-[#6B6280]">
                {item.viewCount} views · {item.reactionCount} reactions
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge tone={item.status === "PUBLISHED" ? "ready" : "stub"}>{item.status}</Badge>
              <Link href={`/dashboard/birthday/${item.id}`} className="text-sm font-semibold text-primary">
                Manage
              </Link>
              <Link href={`/create?id=${item.id}`} className="text-sm font-semibold text-primary">
                Edit
              </Link>
              {item.status === "PUBLISHED" || item.status === "SCHEDULED" ? (
                <Link href={item.sharePath} className="text-sm font-semibold text-primary">
                  Open
                </Link>
              ) : null}
            </div>
          </Card>
        ))}
        {birthdays.length === 0 ? (
          <EmptyState
            title="No birthdays yet"
            body="Create a surprise to see drafts here."
            actionLabel="Create surprise"
            actionHref="/create"
          />
        ) : null}
      </div>
    </PageShell>
  );
}
