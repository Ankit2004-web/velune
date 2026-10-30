"use client";

import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { qrSvg } from "@/lib/qr";
import { absoluteShareUrl, shareTargets } from "@/lib/share";

export function SendGift({
  sharePath,
  recipientName,
  published,
}: {
  sharePath?: string;
  recipientName: string;
  published: boolean;
}) {
  const [email, setEmail] = useState("");
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const name = recipientName.trim() || "them";
  const url = sharePath ? absoluteShareUrl(sharePath) : "";
  const targets = sharePath ? shareTargets(sharePath, recipientName, email) : null;

  async function copy() {
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function shareMore() {
    if (!url || !navigator.share) {
      await copy();
      return;
    }
    try {
      await navigator.share({
        title: `A birthday surprise for ${name}`,
        text: `A birthday surprise for ${name}. Open it when you have a quiet minute.`,
        url,
      });
      setShared(true);
      window.setTimeout(() => setShared(false), 2000);
    } catch {
      setShared(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_200px] lg:items-start">
      <div className="min-w-0 space-y-4">
        <div>
          <p className="text-xs tracking-[0.16em] text-[#8B63C7]">The link</p>
          <h3 className="mt-1 font-display text-2xl text-[#10091F]">One private page for {name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#6B6280]">
            {published
              ? "This link is open. Send it when you want the night to begin."
              : "This link already opens their page. Publish when you want it marked as sent."}
          </p>
        </div>
        <div className="space-y-1.5">
          <p className="text-[13px] font-medium tracking-wide text-[#21102F]">Gift link</p>
          <p
            id="gift-link"
            className="break-all rounded-2xl border border-[#E4D8F2] bg-[#FFFCF8] px-4 py-3 text-sm leading-relaxed text-[#10091F]"
          >
            {url || "The link appears as soon as the draft is saved."}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="secondary" className="h-11 rounded-full px-5" onClick={() => void copy()} disabled={!url}>
            {copied ? "Copied" : "Copy link"}
          </Button>
          {url ? (
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center rounded-full border border-[#E4D8F2] bg-white px-5 text-sm font-semibold text-[#21102F]"
            >
              Open the page
            </a>
          ) : null}
        </div>
      </div>
      <div className="rounded-[24px] border border-[#E4D8F2] bg-white p-4 text-center">
        <p className="text-xs tracking-[0.16em] text-[#8B63C7]">QR</p>
        {url ? (
          <div
            className="mx-auto mt-3 w-40"
            dangerouslySetInnerHTML={{ __html: qrSvg(url, 160) }}
          />
        ) : (
          <div className="mx-auto mt-3 h-40 w-40 rounded-2xl bg-[#F7F4FC]" />
        )}
        <p className="mt-3 text-xs leading-relaxed text-[#6B6280]">Same page. Print it or tuck it in a card.</p>
      </div>
      </div>
      <section className="rounded-[24px] border border-[#E4D8F2] bg-[#FFFCF8] p-5 sm:p-6">
        <p className="text-xs tracking-[0.16em] text-[#8B63C7]">Send it</p>
        <h3 className="mt-1 font-display text-2xl text-[#10091F]">Where it goes</h3>
        <div className="mt-4 max-w-md">
          <Input
            id="recipient-email"
            label="Their email"
            type="email"
            value={email}
            placeholder="name@gmail.com"
            onChange={(event) => setEmail(event.target.value)}
            hint="Used for Gmail and Mail. You still press send."
          />
        </div>
        <ul className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-5">
          <ShareIcon href={targets?.whatsapp} label="WhatsApp" mark={<WhatsAppMark />} tone="bg-[#25D366] text-white" />
          <ShareIcon href={targets?.gmail} label="Gmail" mark={<GmailMark />} tone="bg-white text-[#EA4335] ring-1 ring-[#E4D8F2]" />
          <ShareIcon href={targets?.telegram} label="Telegram" mark={<TelegramMark />} tone="bg-[#229ED9] text-white" />
          <ShareIcon href={targets?.sms} label="Messages" mark={<MessagesMark />} tone="bg-[#34C759] text-white" external={false} />
          <ShareIcon href={targets?.mail} label="Mail" mark={<MailMark />} tone="bg-[#21102F] text-[#FFF1D4]" external={false} />
          <ShareIcon href={targets?.facebook} label="Facebook" mark={<FacebookMark />} tone="bg-[#1877F2] text-white" />
          <ShareIcon href={targets?.x} label="X" mark={<XMark />} tone="bg-[#10091F] text-white" />
          <ShareIcon href={targets?.linkedin} label="LinkedIn" mark={<LinkedInMark />} tone="bg-[#0A66C2] text-white" />
          <li className="min-w-0">
            <button
              type="button"
              onClick={() => void shareMore()}
              disabled={!url}
              className="flex w-full min-w-0 flex-col items-center gap-2 rounded-2xl border border-[#E4D8F2] bg-white px-2 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F64F91] disabled:opacity-40"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#432078] text-white">
                <MoreMark />
              </span>
              <span className="w-full truncate text-center text-xs font-medium text-[#21102F]">{shared ? "Shared" : "More"}</span>
            </button>
          </li>
        </ul>
        <p className="mt-4 text-xs leading-relaxed text-[#6B6280]">
          More opens the phone share sheet, including Instagram, Messenger, and Snapchat.
        </p>
      </section>
    </div>
  );
}

function ShareIcon({
  href,
  label,
  mark,
  tone,
  external = true,
}: {
  href?: string;
  label: string;
  mark: ReactNode;
  tone: string;
  external?: boolean;
}) {
  const face = (
    <span className="flex w-full min-w-0 flex-col items-center gap-2 rounded-2xl border border-[#E4D8F2] bg-white px-2 py-3">
      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${tone}`}>{mark}</span>
      <span className="w-full truncate text-center text-xs font-medium text-[#21102F]">{label}</span>
    </span>
  );
  if (!href) {
    return (
      <li className="min-w-0">
        <span className="block opacity-40" aria-hidden="true">
          {face}
        </span>
      </li>
    );
  }
  return (
    <li className="min-w-0">
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        aria-label={label}
        className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F64F91]"
      >
        {face}
      </a>
    </li>
  );
}

function Glyph({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      {children}
    </svg>
  );
}

function WhatsAppMark() {
  return (
    <Glyph>
      <path
        fill="currentColor"
        d="M12 3.1A8.8 8.8 0 0 0 4.5 16.4L3.3 20.8l4.5-1.2A8.8 8.8 0 1 0 12 3.1Zm4.8 12.4c-.2.6-1.2 1.1-1.7 1.2-.4 0-.9.1-1.5-.1-.4-.1-.8-.3-1.3-.5-2.1-1.1-3.5-3.4-3.6-3.6-.1-.2-.9-1.2-.9-2.3 0-1.1.6-1.6.8-1.8.2-.2.4-.3.6-.3h.4c.1 0 .3 0 .5.4.1.4.6 1.5.6 1.6 0 .2 0 .3-.1.5l-.3.4c-.1.1-.2.3-.1.5.2.4.8 1.2 1.6 1.9.9.8 1.7 1.1 2 .1.1-.1.3 0 .5.1l1 .5c.2.1.4 0 .5.1.2.1 1 .5 1.2.6.2.1.2.2.2.4 0 .2-.1.8-.3 1.3Z"
      />
    </Glyph>
  );
}

function GmailMark() {
  return (
    <Glyph>
      <path fill="#EA4335" d="M3.5 7.2 12 13.2l8.5-6v9.2a1.6 1.6 0 0 1-1.6 1.6H5.1a1.6 1.6 0 0 1-1.6-1.6V7.2Z" />
      <path fill="#FBBC05" d="M3.5 7.2v9.2l4.2-3.3L3.5 7.2Z" />
      <path fill="#34A853" d="M20.5 7.2v9.2l-4.2-3.3 4.2-5.9Z" />
      <path fill="#4285F4" d="m12 13.2-8.5-6a1.7 1.7 0 0 1 1.6-1.1h13.8a1.7 1.7 0 0 1 1.6 1.1L12 13.2Z" />
    </Glyph>
  );
}

function TelegramMark() {
  return (
    <Glyph>
      <path fill="currentColor" d="M19.8 5.4 3.9 11.5c-1.1.4-1.1 1 .2 1.3l4.1 1.3 1.6 4.8c.2.6.1.8.7.8.4 0 .6-.2.8-.4l2.3-2.2 4.3 3.2c.8.4 1.3.2 1.5-.7l2.7-12.8c.3-1.1-.4-1.6-1.3-1.2Z" />
    </Glyph>
  );
}

function MessagesMark() {
  return (
    <Glyph>
      <path
        fill="currentColor"
        d="M12 4.2c-4.6 0-8.2 3.1-8.2 7.1 0 2.2 1.2 4.2 3.2 5.5-.1.8-.5 2-1.4 2.8 1.3.1 2.6-.4 3.4-1 .9.3 1.9.4 3 .4 4.6 0 8.2-3.1 8.2-7.1S16.6 4.2 12 4.2Z"
      />
    </Glyph>
  );
}

function MailMark() {
  return (
    <Glyph>
      <rect x="3.2" y="5.2" width="17.6" height="13.6" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4.2 7.2 12 12.4l7.8-5.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </Glyph>
  );
}

function FacebookMark() {
  return (
    <Glyph>
      <path fill="currentColor" d="M14.2 20.5v-6.8h2.3l.3-2.6h-2.6V9.4c0-.8.2-1.3 1.4-1.3H17V5.8c-.2 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5v2h-2.3v2.6h2.3v6.8h2.6Z" />
    </Glyph>
  );
}

function XMark() {
  return (
    <Glyph>
      <path fill="currentColor" d="M5 4.8h3.2l3.3 4.6 3.8-4.6H18l-5.2 6.2L18.4 19h-3.2l-3.6-5-4.2 5H4.8l5.6-6.6L5 4.8Z" />
    </Glyph>
  );
}

function LinkedInMark() {
  return (
    <Glyph>
      <path
        fill="currentColor"
        d="M6.7 9.2H4.1V19h2.6V9.2ZM5.4 4.6A1.5 1.5 0 1 0 5.4 7.6 1.5 1.5 0 0 0 5.4 4.6ZM19.8 13.2c0-2.8-1.5-4.1-3.5-4.1-1.6 0-2.3.9-2.7 1.5V9.2H11v9.8h2.6v-5.2c0-1.4.3-2.7 2-2.7s1.7 1.5 1.7 2.8V19h2.5v-5.8Z"
      />
    </Glyph>
  );
}

function MoreMark() {
  return (
    <Glyph>
      <circle cx="6" cy="12" r="1.6" fill="currentColor" />
      <circle cx="12" cy="12" r="1.6" fill="currentColor" />
      <circle cx="18" cy="12" r="1.6" fill="currentColor" />
    </Glyph>
  );
}
