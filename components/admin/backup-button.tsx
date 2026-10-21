"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function BackupButton() {
  const [message, setMessage] = useState<string | null>(null);

  return (
    <div className="space-y-2">
      <Button
        type="button"
        variant="secondary"
        onClick={() => {
          void fetch("/api/admin/backup", { method: "POST" })
            .then(async (response) => {
              const data = (await response.json()) as { error?: string; job?: { id: string; status: string } };
              setMessage(response.ok ? `Backup ${data.job?.status ?? "queued"}` : data.error || "Backup failed");
            })
            .catch(() => setMessage("Backup failed"));
        }}
      >
        Run local backup
      </Button>
      {message ? <p className="text-sm text-[#6B6280]">{message}</p> : null}
    </div>
  );
}
