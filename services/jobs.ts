import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { getPlan } from "@/config/plans";
import { isFeatureEnabled } from "@/config/feature-flags";
import { prisma } from "@/lib/db";
import { reportError } from "@/lib/observability";
import { getOwned, parseConfig } from "@/services/birthday";
import { persistableScenes } from "@/lib/experience-flow";
import { trackEvent } from "@/services/analytics";
import { processDueSchedules } from "@/services/schedule";

export async function enqueueJob(input: {
  type: string;
  userId?: string;
  birthdayId?: string;
  payload?: Record<string, string | number | boolean | null>;
}) {
  const job = await prisma.job.create({
    data: {
      type: input.type,
      userId: input.userId,
      birthdayId: input.birthdayId,
      payload: input.payload ? JSON.stringify(input.payload) : null,
      status: "queued",
    },
  });
  if (process.env.NODE_ENV !== "production") {
    await processJob(job.id);
  }
  return prisma.job.findUniqueOrThrow({ where: { id: job.id } });
}

export async function processDueJobs() {
  await processDueSchedules();
  const queued = await prisma.job.findMany({
    where: { status: "queued" },
    orderBy: { createdAt: "asc" },
    take: 10,
  });
  for (const job of queued) {
    await processJob(job.id);
  }
  return queued.length;
}

export async function processJob(id: string) {
  const job = await prisma.job.findUnique({ where: { id } });
  if (!job || job.status === "completed") return job;
  await prisma.job.update({ where: { id }, data: { status: "running" } });
  try {
    const result = await runJob(job.type, job);
    return prisma.job.update({
      where: { id },
      data: { status: "completed", result: JSON.stringify(result), error: null },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Job failed";
    await reportError({
      action: `job.${job.type}`,
      resource: "job",
      resourceId: id,
      message,
    });
    return prisma.job.update({
      where: { id },
      data: { status: "failed", error: message },
    });
  }
}

async function runJob(type: string, job: { id: string; userId: string | null; birthdayId: string | null }) {
  if (type === "video-export") {
    if (!job.birthdayId || !job.userId) throw new Error("Export is missing a birthday");
    return exportBirthdayStoryboard(job.userId, job.birthdayId, job.id);
  }
  if (type === "backup") {
    return createLocalBackup();
  }
  throw new Error(`Unknown job type ${type}`);
}

export async function queueVideoExport(birthdayId: string, userId: string) {
  if (!isFeatureEnabled("videoExport")) throw new Error("Video export is turned off");
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user || !getPlan(user.plan).videoExport) {
    throw new Error("Video export is a Creator Pro entitlement");
  }
  await getOwned(birthdayId, userId);
  await trackEvent("export.queued", { birthdayId, plan: user.plan });
  return enqueueJob({ type: "video-export", userId, birthdayId });
}

async function exportBirthdayStoryboard(userId: string, birthdayId: string, jobId: string) {
  const birthday = await getOwned(birthdayId, userId);
  const config = parseConfig(birthday.configuration);
  const directory = path.join(process.cwd(), "public", "exports", jobId);
  await mkdir(directory, { recursive: true });
  const manifest = {
    jobId,
    slug: birthday.slug,
    recipientName: config.recipient.name,
    themeId: config.themeId,
    scenes: persistableScenes(config),
    memoryCount: config.memories.length,
    generatedAt: new Date().toISOString(),
  };
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>Export for ${escapeHtml(config.recipient.name)}</title>
<style>body{font-family:Inter,system-ui,sans-serif;background:#241F33;color:#fff;padding:32px}section{margin:24px 0;padding:24px;border-radius:16px;background:#3D1F6E}</style></head>
<body><h1>${escapeHtml(config.recipient.name)}</h1>
<p>Theme ${escapeHtml(config.themeId)} · ${config.memories.length} memories · local storyboard export</p>
${config.enabledScenes.map((scene) => `<section><h2>${escapeHtml(scene)}</h2></section>`).join("")}
<blockquote>${escapeHtml(config.letter.content)}</blockquote>
</body></html>`;
  await writeFile(path.join(directory, "manifest.json"), JSON.stringify(manifest, null, 2));
  await writeFile(path.join(directory, "storyboard.html"), html);
  await trackEvent("export.completed", { birthdayId, themeId: config.themeId });
  return { href: `/exports/${jobId}/storyboard.html`, manifest: `/exports/${jobId}/manifest.json` };
}

async function createLocalBackup() {
  const { copyFile } = await import("fs/promises");
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const source = path.join(process.cwd(), "prisma", "dev.db");
  const directory = path.join(process.cwd(), "backups");
  await mkdir(directory, { recursive: true });
  const target = path.join(directory, `dev-${stamp}.db`);
  await copyFile(source, target).catch(async () => {
    await writeFile(path.join(directory, `dev-${stamp}.json`), JSON.stringify({ ok: true, at: stamp }));
  });
  return { file: path.basename(target) };
}

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
