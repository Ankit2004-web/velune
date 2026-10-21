"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PageShell } from "@/components/layout/page-shell";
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
    <PageShell>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl text-violet-900">Dashboard</h1>
          <p className="mt-2 text-[#5C5670]">
            {session?.isGuest
              ? "You are on a guest session. Sign in to keep drafts across devices."
              : `Signed in${session?.email ? ` as ${session.email}` : ""}.`}
          </p>
        </div>
        <div className="flex gap-3">
          {session?.isGuest ? (
            <Link href="/login" className="text-sm font-semibold text-primary">
              Sign in
            </Link>
          ) : null}
          <Link href="/pricing" className="text-sm font-semibold text-primary">
            {plan.id === "free" ? "Upgrade" : "Manage plan"}
          </Link>
        </div>
      </div>

      <Card className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-[#6B6280]">Current plan</p>
          <p className="font-display text-2xl text-violet-900">{plan.name}</p>
        </div>
        <p className="text-sm text-[#5C5670]">
          {plan.photos} photos · {formatPlanPrice(plan.id)} · {plan.scheduling ? "scheduling on" : "no scheduling"}
        </p>
      </Card>

      {funnel ? (
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          <Card>
            <p className="text-sm text-[#6B6280]">Created</p>
            <p className="font-display text-3xl">{funnel.created}</p>
          </Card>
          <Card>
            <p className="text-sm text-[#6B6280]">Published</p>
            <p className="font-display text-3xl">{funnel.published}</p>
          </Card>
          <Card>
            <p className="text-sm text-[#6B6280]">Views</p>
            <p className="font-display text-3xl">{funnel.viewed}</p>
          </Card>
          <Card>
            <p className="text-sm text-[#6B6280]">Reactions</p>
            <p className="font-display text-3xl">{funnel.reacted}</p>
          </Card>
        </div>
      ) : null}

      {templates.length > 0 ? (
        <div className="mt-8">
          <h2 className="font-display text-2xl text-violet-900">Templates</h2>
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
          <Card key={item.id} className="flex flex-wrap items-center justify-between gap-3">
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
