"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { api, type BirthdayDto } from "@/lib/api-client";
import { ShareKit } from "@/components/share/share-kit";

export function BirthdayManageClient({ id }: { id: string }) {
  const router = useRouter();
  const [birthday, setBirthday] = useState<BirthdayDto | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [scheduledAt, setScheduledAt] = useState("");
  const [domains, setDomains] = useState<{ host: string; status: string; birthdayId: string | null }[]>([]);

  useEffect(() => {
    void api
      .getBirthday(id)
      .then((result) => {
        setBirthday(result.birthday);
        setScheduledAt(result.birthday.scheduledAt ? result.birthday.scheduledAt.toString().slice(0, 16) : "");
      })
      .catch((loadError: unknown) => setError(loadError instanceof Error ? loadError.message : "Not found"));
    void api
      .listDomains()
      .then((result) => setDomains(result.domains.filter((item) => item.birthdayId === id)))
      .catch(() => undefined);
  }, [id]);

  if (error) return <p className="text-danger">{error}</p>;
  if (!birthday) return <p>Loading…</p>;

  return (
    <div className="space-y-4">
      <h1 className="font-display text-4xl text-violet-900">{birthday.recipientName || "Untitled birthday"}</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <p className="text-sm text-[#6B6280]">Views</p>
          <p className="font-display text-3xl">{birthday.viewCount}</p>
        </Card>
        <Card>
          <p className="text-sm text-[#6B6280]">Reactions</p>
          <p className="font-display text-3xl">{birthday.reactionCount}</p>
        </Card>
        <Card>
          <p className="text-sm text-[#6B6280]">Status</p>
          <p className="font-display text-3xl">{birthday.status}</p>
        </Card>
      </div>
      <Card>
        <h2 className="font-semibold">Schedule</h2>
        <p className="mt-2 text-sm text-[#6B6280]">
          {birthday.scheduledAt
            ? `Currently set for ${new Date(birthday.scheduledAt).toLocaleString()}`
            : "No scheduled go-live yet."}
        </p>
        <div className="mt-3 space-y-3">
          <Input
            label="Reschedule"
            type="datetime-local"
            value={scheduledAt}
            onChange={(event) => setScheduledAt(event.target.value)}
          />
          <Button
            type="button"
            variant="secondary"
            onClick={() =>
              void api
                .scheduleBirthday(birthday.id, new Date(scheduledAt).toISOString())
                .then((result) => setBirthday(result.birthday))
            }
          >
            Save schedule
          </Button>
        </div>
      </Card>
      {domains.length > 0 ? (
        <Card>
          <h2 className="font-semibold">Custom domains</h2>
          <ul className="mt-2 space-y-1 text-sm text-[#5C5670]">
            {domains.map((domain) => (
              <li key={domain.host}>
                {domain.host} · {domain.status}
              </li>
            ))}
          </ul>
        </Card>
      ) : null}
      {(birthday.status === "PUBLISHED" || birthday.status === "SCHEDULED") && (
        <Card>
          <ShareKit
            sharePath={birthday.sharePath}
            birthdayId={birthday.id}
            recipientName={birthday.recipientName}
            passcodeEnabled={birthday.passcodeEnabled}
          />
        </Card>
      )}
      <CollaboratorReview id={id} />
      <div className="flex flex-wrap gap-2">
        <Link href={`/create?id=${birthday.id}`}>
          <Button>Edit</Button>
        </Link>
        <Button
          variant="secondary"
          onClick={() =>
            void api.duplicateBirthday(birthday.id).then((result) => router.push(`/create?id=${result.birthday.id}`))
          }
        >
          Duplicate
        </Button>
        {birthday.status === "PUBLISHED" ? (
          <Link href={birthday.sharePath}>
            <Button variant="secondary">Open live page</Button>
          </Link>
        ) : null}
        <Button
          variant="danger"
          onClick={() =>
            void api.deleteBirthday(birthday.id).then(() => router.push("/dashboard"))
          }
        >
          Archive
        </Button>
      </div>
    </div>
  );
}

function CollaboratorReview({ id }: { id: string }) {
  const [rows, setRows] = useState<
    { id: string; email: string; status: string; contributions: { id: string; kind: string; status: string; payload: string }[] }[]
  >([]);

  async function refresh() {
    const result = await api.listCollaborators(id);
    setRows(result.collaborators);
  }

  useEffect(() => {
    void refresh().catch(() => undefined);
  }, [id]);

  const pending = rows.flatMap((row) =>
    row.contributions.filter((item) => item.status === "pending").map((item) => ({ ...item, email: row.email })),
  );

  if (pending.length === 0) return null;

  return (
    <Card>
      <h2 className="font-semibold">Pending contributions</h2>
      <div className="mt-3 space-y-3">
        {pending.map((item) => (
          <div key={item.id} className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-[#5C5670]">
              {item.email} · {item.kind}
            </p>
            <div className="flex gap-2">
              <Button
                size="sm"
                onClick={() => void api.reviewContribution(id, item.id, "approved").then(() => refresh())}
              >
                Approve
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => void api.reviewContribution(id, item.id, "rejected").then(() => refresh())}
              >
                Reject
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
