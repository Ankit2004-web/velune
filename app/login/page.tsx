import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AuthPanel } from "@/components/auth/auth-panel";
import { HowItWorks } from "@/components/auth/how-it-works";
import { LoginForm } from "@/components/auth/login-form";
import { LoginHero } from "@/components/auth/login-hero";
import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";
import { googleAuthEnabled } from "@/lib/auth";
import { APP_NAME } from "@/lib/brand";
import { getSessionUser } from "@/lib/session";

export const metadata: Metadata = {
  title: `Sign in · ${APP_NAME}`,
  description: "A private gift, made for one. Sign in to pack photos, memories, music and words.",
};

function WhatTheySee() {
  return (
    <Card className="overflow-hidden bg-violet-900 p-5 text-white sm:p-6">
      <p className="text-xs uppercase tracking-[0.2em] text-lavender">What they see</p>
      <div className="mx-auto mt-6 w-full max-w-[280px] rounded-[28px] border border-white/15 bg-violet-950/60 p-4 shadow-2xl">
        <p className="text-center text-[10px] uppercase tracking-[0.22em] text-lavender">Romantic Rose</p>
        <p className="mt-3 text-center font-display text-3xl">A gift for Aanya</p>
        <div className="relative mx-auto mt-6 h-32 w-32">
          <span className="absolute inset-x-6 top-16 h-16 rounded-md bg-white/15" />
          <span className="absolute inset-x-4 top-8 h-12 rounded-md bg-rose/90" />
          <span className="absolute left-1/2 top-6 h-8 w-2.5 -translate-x-1/2 bg-gold" />
        </div>
        <p className="mt-3 text-center text-sm text-lavender">Tap the box to open</p>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-2 text-center text-xs text-lavender">
        <span>Sealed</span>
        <span>Unwrap</span>
        <span>Letter</span>
      </div>
    </Card>
  );
}

export default async function LoginPage() {
  const user = await getSessionUser();
  if (user && !user.isGuest) {
    redirect("/create");
  }

  return (
    <PageShell>
      <section className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
        <div>
          <LoginHero />
          <div className="mt-8 hidden lg:block">
            <WhatTheySee />
          </div>
        </div>

        <div>
          <AuthPanel>
            <Suspense fallback={<p className="text-sm text-[#6B6280]">Loading sign-in…</p>}>
              <LoginForm googleEnabled={googleAuthEnabled()} />
            </Suspense>
            <p className="mt-8 text-center text-xs text-[#6B6280]">
              <Link href="/legal/privacy" className="transition-colors duration-200 hover:text-violet-900">
                Privacy
              </Link>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <Link href="/legal/terms" className="transition-colors duration-200 hover:text-violet-900">
                Terms
              </Link>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>© {APP_NAME}</span>
            </p>
          </AuthPanel>
          <div className="mt-8 lg:hidden">
            <WhatTheySee />
          </div>
        </div>
      </section>

      <HowItWorks />
    </PageShell>
  );
}
