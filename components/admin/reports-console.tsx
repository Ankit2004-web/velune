"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type ReportRow = {
  id: string;
  reason: string;
  status: string;
  slug: string;
  birthdayStatus: string;
};

export function ReportsConsole({ initial }: { initial: ReportRow[] }) {
  const [rows, setRows] = useState(initial);

  async function resolve(id: string, status: "resolved" | "dismissed") {
    const response = await fetch("/api/admin/reports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (!response.ok) return;
    setRows((current) => current.map((row) => (row.id === id ? { ...row, status } : row)));
  }

  return (
    <div className="mt-6 space-y-3">
      {rows.map((row) => (
        <Card key={row.id} className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-semibold">/b/{row.slug}</p>
            <p className="text-sm text-[#6B6280]">
              {row.reason} · {row.status} · birthday {row.birthdayStatus}
            </p>
          </div>
          {row.status === "open" ? (
            <div className="flex gap-2">
              <Button size="sm" onClick={() => void resolve(row.id, "resolved")}>
                Resolve
              </Button>
              <Button size="sm" variant="secondary" onClick={() => void resolve(row.id, "dismissed")}>
                Dismiss
              </Button>
            </div>
          ) : null}
        </Card>
      ))}
      {rows.length === 0 ? <Card>No reports yet.</Card> : null}
    </div>
  );
}
