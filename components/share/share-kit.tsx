"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { absoluteShareUrl, shareCaption, whatsappShareHref } from "@/lib/share";

export function ShareKit({
  sharePath,
  birthdayId,
  recipientName,
  passcodeEnabled,
}: {
  sharePath: string;
  birthdayId?: string;
  recipientName: string;
  passcodeEnabled?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const url = absoluteShareUrl(sharePath);

  async function copy() {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose">Send the gift</p>
        <h3 className="mt-1 font-display text-2xl text-violet-900">One private link</h3>
        <p className="mt-2 text-sm text-[#5C5670]">{shareCaption(recipientName)}</p>
      </div>
      <p className="break-all rounded-md bg-lavender/60 px-3 py-2 font-mono text-sm text-violet-900">{url}</p>
      <div className="flex flex-wrap gap-2">
        <a href={whatsappShareHref(sharePath, recipientName)} target="_blank" rel="noreferrer">
          <Button type="button">Send on WhatsApp</Button>
        </a>
        <Button type="button" variant="secondary" onClick={() => void copy()}>
          {copied ? "Copied" : "Copy link"}
        </Button>
        <a href={sharePath} target="_blank" rel="noreferrer">
          <Button type="button" variant="ghost">
            Open as they will
          </Button>
        </a>
      </div>
      {passcodeEnabled ? (
        <p className="text-sm text-[#6B6280]">
          This gift is locked. Send the passcode in a second message so the link stays private if it is forwarded.
        </p>
      ) : null}
      {birthdayId ? (
        <div>
          <p className="text-sm font-semibold text-violet-900">Hide the QR in a real gift</p>
          <p className="mt-1 text-sm text-[#6B6280]">Print it, tuck it in a card, or add it to a box. Same private page.</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/api/birthdays/${birthdayId}/qr`} alt="Share QR code" className="mt-3 h-40 w-40 bg-white" />
        </div>
      ) : null}
    </div>
  );
}
