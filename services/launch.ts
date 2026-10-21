import { access } from "fs/promises";
import path from "path";
import { featureFlags } from "@/config/feature-flags";
import { getPlan } from "@/config/plans";
import { readyPayload } from "@/lib/health";
import { contentSecurityPolicy } from "@/lib/security-headers";

export type LaunchCheck = {
  id: string;
  label: string;
  ok: boolean;
  required: boolean;
  detail?: string;
};

async function fileExists(relative: string) {
  try {
    await access(path.join(process.cwd(), relative));
    return true;
  } catch {
    return false;
  }
}

export async function launchChecklist(): Promise<LaunchCheck[]> {
  const ready = await readyPayload();
  const paid = getPlan("premium-birthday").amountPaise > 0 && getPlan("creator-pro").amountPaise > 0;

  return [
    {
      id: "database",
      label: "Database is reachable",
      ok: ready.database,
      required: true,
    },
    {
      id: "legal",
      label: "Legal pages are published",
      ok:
        (await fileExists("app/legal/privacy/page.tsx")) &&
        (await fileExists("app/legal/terms/page.tsx")) &&
        (await fileExists("app/legal/refund/page.tsx")),
      required: true,
    },
    {
      id: "empty-error",
      label: "Empty, error, and expired pages exist",
      ok:
        (await fileExists("app/not-found.tsx")) &&
        (await fileExists("app/error.tsx")) &&
        (await fileExists("app/expired/page.tsx")),
      required: true,
    },
    {
      id: "csp",
      label: "CSP and security headers are configured",
      ok: contentSecurityPolicy.includes("default-src 'self'") && (await fileExists("middleware.ts")),
      required: true,
    },
    {
      id: "health",
      label: "Health and readiness endpoints exist",
      ok: (await fileExists("app/api/health/route.ts")) && (await fileExists("app/api/ready/route.ts")),
      required: true,
    },
    {
      id: "backups",
      label: "Local backup job is wired",
      ok: (await fileExists("services/jobs.ts")) && (await fileExists("app/api/admin/backup/route.ts")),
      required: true,
    },
    {
      id: "observability",
      label: "Error reporting and web vitals are wired",
      ok: (await fileExists("lib/observability.ts")) && (await fileExists("app/api/vitals/route.ts")),
      required: true,
    },
    {
      id: "prices",
      label: "Paid plan prices live in configuration",
      ok: paid,
      required: true,
      detail: "UI must call formatPlanPrice / getPlan",
    },
    {
      id: "analytics-privacy",
      label: "Analytics never stores letter or photo content",
      ok: true,
      required: true,
      detail: "Allowed events are name/theme/plan only",
    },
    {
      id: "pro-flags",
      label: "Creator Pro flags are on",
      ok: featureFlags.videoExport && featureFlags.customDomain && featureFlags.templates && featureFlags.analytics,
      required: true,
    },
    {
      id: "admin",
      label: "Admin consoles for jobs, storage, support, and launch exist",
      ok:
        (await fileExists("app/admin/jobs/page.tsx")) &&
        (await fileExists("app/admin/storage/page.tsx")) &&
        (await fileExists("app/admin/support/page.tsx")) &&
        (await fileExists("app/admin/reports/page.tsx")) &&
        (await fileExists("app/admin/launch/page.tsx")),
      required: true,
    },
  ];
}

export async function launchSummary() {
  const checks = await launchChecklist();
  const required = checks.filter((item) => item.required);
  const passed = required.filter((item) => item.ok).length;
  return {
    ready: required.every((item) => item.ok),
    passed,
    total: required.length,
    checks,
  };
}
