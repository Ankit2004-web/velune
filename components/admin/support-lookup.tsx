"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type SupportResult = Record<string, string | number | null | undefined>;

export function SupportLookup() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<SupportResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function search() {
    setError(null);
    const response = await fetch(`/api/admin/support?q=${encodeURIComponent(query)}`);
    const data = (await response.json()) as { result?: SupportResult; error?: string };
    if (!response.ok) {
      setResult(null);
      setError(data.error || "Lookup failed");
      return;
    }
    setResult(data.result ?? null);
  }

  return (
    <div className="mt-6 space-y-4">
      <Input label="Slug, birthday id, or email" value={query} onChange={(event) => setQuery(event.target.value)} />
      <Button type="button" onClick={() => void search()}>
        Look up
      </Button>
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      {result ? (
        <Card>
          <dl className="grid gap-2 text-sm">
            {Object.entries(result).map(([key, value]) =>
              typeof value === "object" && value !== null ? (
                Object.entries(value).map(([nested, nestedValue]) => (
                  <div key={`${key}.${nested}`} className="flex justify-between gap-4">
                    <dt className="text-[#6B6280]">
                      {key}.{nested}
                    </dt>
                    <dd>{String(nestedValue ?? "—")}</dd>
                  </div>
                ))
              ) : (
                <div key={key} className="flex justify-between gap-4">
                  <dt className="text-[#6B6280]">{key}</dt>
                  <dd>{String(value ?? "—")}</dd>
                </div>
              ),
            )}
          </dl>
        </Card>
      ) : null}
    </div>
  );
}
