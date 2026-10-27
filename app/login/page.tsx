import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AuthPanel } from "@/components/auth/auth-panel";
import { HowItWorks } from "@/components/auth/how-it-works";
import { LoginForm } from "@/components/auth/login-form";
import { LoginHero } from "@/components/auth/login-hero";
import { PageShell } from "@/components/layout/page-shell";
import { googleAuthEnabled } from "@/lib/auth";
import { APP_NAME } from "@/lib/brand";
import { getSessionUser } from "@/lib/session";

export const metadata: Metadata = {
  title: `Sign in · ${APP_NAME}`,
  description: "A private gift, made for one. Sign in to pack photos, memories, music and words.",
};

export default async function LoginPage() {
  const user = await getSessionUser();
  if (user && !user.isGuest) {
    redirect("/create");
  }

  return (
    <PageShell tone="night">
      <section className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,420px)] lg:gap-16">
        <LoginHero />
        <div className="studio-rise min-w-0 lg:justify-self-end">
          <p className="mb-5 font-display text-3xl leading-tight text-[#FFF1D4] lg:hidden">Something lovely starts here.</p>
          <AuthPanel>
            <Suspense fallback={<p className="text-sm text-[#6B6280]">Loading sign-in…</p>}>
              <LoginForm googleEnabled={googleAuthEnabled()} />
            </Suspense>
            <p className="mt-6 text-center text-xs text-[#6B6280]">
              <Link href="/legal/privacy" className="underline-offset-4 transition-colors duration-200 hover:text-violet-900 hover:underline">
                Privacy
              </Link>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <Link href="/legal/terms" className="underline-offset-4 transition-colors duration-200 hover:text-violet-900 hover:underline">
                Terms
              </Link>
            </p>
          </AuthPanel>
        </div>
      </section>

      <HowItWorks />
    </PageShell>
  );
}
