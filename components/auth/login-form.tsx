"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PrivacyNote } from "@/components/auth/privacy-note";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api-client";
import { DEFAULT_AFTER_AUTH, safeNextPath } from "@/lib/auth-redirect";

function GoogleMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
      <path
        fill="#4285F4"
        d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.4c-.3 1.5-1.1 2.7-2.4 3.6v3h3.9c2.3-2.1 3.6-5.2 3.6-8.7z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1C3.4 21.3 7.4 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.4 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.7.4-2.4V6.5H1.4C.5 8.3 0 10.1 0 12s.5 3.7 1.4 5.5l4-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.8c1.7 0 3.3.6 4.5 1.8l3.4-3.4C17.9 1.1 15.2 0 12 0 7.4 0 3.4 2.7 1.4 6.5l4 3.1C6.3 6.9 8.9 4.8 12 4.8z"
      />
    </svg>
  );
}

function Spinner() {
  return (
    <span
      className="login-spinner h-5 w-5 animate-spin rounded-full border-2 border-violet-900/20 border-t-violet-900"
      aria-hidden="true"
    />
  );
}

export function LoginForm({ googleEnabled }: { googleEnabled: boolean }) {
  const params = useSearchParams();
  const next = safeNextPath(params.get("next") ?? DEFAULT_AFTER_AUTH);
  const [email, setEmail] = useState("");
  const [verifyUrl, setVerifyUrl] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [googlePending, setGooglePending] = useState(false);
  const [showEmail, setShowEmail] = useState(false);

  const error = useMemo(() => {
    const code = params.get("error");
    if (code === "invalid-link") return "That sign-in link is invalid or expired.";
    if (code === "missing-token") return "That sign-in link is missing a token.";
    if (code === "google-unconfigured") {
      return "Google sign-in is not configured yet. Use email below, or add Google keys to this server.";
    }
    if (code === "google-failed" || code === "google-state") return "Google sign-in did not complete. Try again.";
    return null;
  }, [params]);

  async function sendLink() {
    setLoading(true);
    setMessage(null);
    try {
      const result = await api.requestMagicLink(email, next);
      setVerifyUrl(result.verifyUrl ?? null);
      setMessage(result.emailed ? "Check your email for a sign-in link." : "Use the local sign-in link below.");
    } catch (sendError) {
      setMessage(sendError instanceof Error ? sendError.message : "Could not send a link");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full text-left">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose">Your private studio</p>
      <h2 className="mt-3 font-display text-[1.85rem] leading-[1.15] text-violet-900">
        Create something
        <br />
        they’ll keep.
      </h2>
      <p className="mt-2 text-sm leading-6 text-[#5C5670]">Sign in to start creating your gift.</p>

      {error ? (
        <p className="mt-5 rounded-lg border border-danger/25 bg-[#FDF2F4] px-3.5 py-3 text-sm leading-6 text-[#8E2433]" role="alert">
          {error}
        </p>
      ) : null}

      <a
        href={`/api/auth/google?next=${encodeURIComponent(next)}`}
        className="mt-6 inline-flex h-12 min-h-12 w-full items-center justify-center gap-3 rounded-2xl border border-[#E4DCF4] bg-white px-5 text-sm font-semibold text-violet-900 shadow-sm transition-[background-color,border-color,transform] duration-200 hover:-translate-y-px hover:bg-[#F7F4FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F64F91] focus-visible:ring-offset-2 aria-disabled:pointer-events-none aria-disabled:opacity-60"
        data-testid="sign-in-google"
        aria-busy={googlePending}
        aria-disabled={googlePending}
        onClick={() => setGooglePending(true)}
      >
        {googlePending ? <Spinner /> : <GoogleMark />}
        Continue with Google
      </a>
      {!googleEnabled ? (
        <p className="mt-2 text-xs leading-5 text-[#6B6280]">Google is not configured on this machine. Email still works.</p>
      ) : null}

      <div className="my-5 flex items-center gap-3" aria-hidden="true">
        <span className="h-px flex-1 bg-[#E8E1F5]" />
        <span className="text-xs font-medium text-[#6B6280]">or</span>
        <span className="h-px flex-1 bg-[#E8E1F5]" />
      </div>

      <Button
        type="button"
        variant="secondary"
        size="lg"
        className="w-full rounded-2xl"
        onClick={() => setShowEmail((current) => !current)}
        aria-expanded={showEmail}
        aria-controls="email-sign-in"
      >
        {showEmail ? "Hide email sign-in" : "Continue with email"}
      </Button>

      {showEmail ? (
        <div id="email-sign-in" className="mt-4 space-y-3 rounded-lg bg-lavender/80 p-4">
          <Input
            label="Email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@email.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="h-12 rounded-2xl px-4"
          />
          <Button
            variant="primary"
            size="lg"
            className="w-full rounded-2xl"
            loading={loading}
            disabled={loading}
            onClick={() => void sendLink()}
          >
            Email me a link
          </Button>
          {message ? (
            <p className="text-sm text-[#5C5670]" role="status">
              {message}
            </p>
          ) : null}
          {verifyUrl ? (
            <p className="break-all text-sm">
              <a
                className="font-semibold text-violet-900 underline-offset-4 transition-colors hover:text-violet-700 hover:underline"
                href={verifyUrl}
              >
                Open local magic link
              </a>
            </p>
          ) : null}
        </div>
      ) : null}

      <PrivacyNote />
    </div>
  );
}
