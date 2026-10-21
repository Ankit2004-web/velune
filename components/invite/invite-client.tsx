"use client";

import { useEffect, useState } from "react";
import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { t } from "@/lib/i18n";

export function InviteClient({ token }: { token: string }) {
  const [recipientName, setRecipientName] = useState("");
  const [name, setName] = useState("");
  const [caption, setCaption] = useState("");
  const [message, setMessage] = useState("");
  const [url, setUrl] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    void fetch(`/api/invite/${token}`)
      .then((response) => response.json())
      .then((data: { recipientName?: string; error?: string }) => {
        if (data.error) setStatus(data.error);
        else setRecipientName(data.recipientName ?? "");
      });
  }, [token]);

  async function upload(file: File) {
    const form = new FormData();
    form.set("file", file);
    form.set("kind", file.type.startsWith("video/") ? "video" : "image");
    const response = await fetch(`/api/invite/${token}/upload`, { method: "POST", body: form });
    const data = (await response.json()) as { media?: { url: string; posterUrl?: string }; error?: string };
    if (!response.ok) throw new Error(data.error || "Upload failed");
    setUrl(data.media?.url ?? "");
  }

  async function submit(kind: "memory" | "message") {
    setStatus(null);
    const response = await fetch(`/api/invite/${token}/contribute`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind,
        name,
        title: name ? `From ${name}` : "A memory",
        caption,
        url,
        message,
      }),
    });
    const data = (await response.json()) as { error?: string };
    if (!response.ok) {
      setStatus(data.error || "Could not send");
      return;
    }
    setStatus("Sent for the creator to approve. Thank you.");
  }

  return (
    <PageShell>
      <div className="mx-auto max-w-lg">
        <Card>
          <h1 className="font-display text-3xl text-violet-900">{t("en", "inviteTitle")}</h1>
          <p className="mt-2 text-sm text-[#6B6280]">
            Contribute a memory or a short note for {recipientName || "this birthday"}. The creator approves it before it goes live.
          </p>
          <div className="mt-5 space-y-4">
            <Input label="Your name" value={name} onChange={(event) => setName(event.target.value)} />
            <Input label="Photo or video caption" value={caption} onChange={(event) => setCaption(event.target.value)} />
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp,video/mp4,video/webm,video/quicktime"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) void upload(file).catch((error: unknown) => setStatus(error instanceof Error ? error.message : "Upload failed"));
              }}
            />
            <Button onClick={() => void submit("memory")}>Send memory</Button>
            <label className="block space-y-1.5">
              <span className="text-sm font-semibold">A note for the letter</span>
              <textarea
                value={message}
                maxLength={2000}
                onChange={(event) => setMessage(event.target.value)}
                className="min-h-28 w-full rounded-md border border-[#E4DDF4] p-3 text-sm"
              />
            </label>
            <Button variant="secondary" onClick={() => void submit("message")}>
              Send note
            </Button>
            {status ? <p className="text-sm text-violet-900">{status}</p> : null}
          </div>
        </Card>
      </div>
    </PageShell>
  );
}
