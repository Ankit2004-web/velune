import { writeAudit } from "@/lib/auth";

export async function reportError(input: {
  action: string;
  resource: string;
  resourceId: string;
  message: string;
}) {
  await writeAudit({
    action: input.action,
    resource: input.resource,
    resourceId: input.resourceId,
    metadata: { message: input.message },
  });

  const dsn = process.env.SENTRY_DSN;
  if (dsn) {
    try {
      await fetch(`${dsn.replace(/\/$/, "")}/store/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input.message, action: input.action }),
      });
    } catch {
      // Local deployments keep the audit row even if Sentry is unreachable.
    }
  }

  const webhook = process.env.ALERT_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: `${input.action} failed on ${input.resource} ${input.resourceId}: ${input.message}`,
        }),
      });
    } catch {
      // Alerts are best-effort.
    }
  }
}
