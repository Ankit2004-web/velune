import { mkdir, readdir, readFile, unlink, writeFile } from "fs/promises";
import path from "path";
import { prisma } from "@/lib/db";
import { assertOwner, NotFoundError } from "@/lib/permissions";
import { limits } from "@/config/limits";

export function mediaFilePath(url: string) {
  if (!url.startsWith("/uploads/")) return null;
  const relative = url.replace(/^\//, "").replace(/\//g, path.sep);
  const root = path.join(process.cwd(), "public");
  const filePath = path.resolve(root, relative);
  if (!filePath.startsWith(path.resolve(root))) return null;
  return filePath;
}

export function mediaContentType(idOrName: string, stored?: string | null) {
  if (stored) return stored;
  const extension = idOrName.toLowerCase().match(/\.[a-z0-9]+$/)?.[0];
  if (extension === ".jpg" || extension === ".jpeg") return "image/jpeg";
  if (extension === ".png") return "image/png";
  if (extension === ".webp") return "image/webp";
  if (extension === ".mp4") return "video/mp4";
  if (extension === ".webm") return "video/webm";
  if (extension === ".mov") return "video/quicktime";
  if (extension === ".mp3") return "audio/mpeg";
  if (extension === ".m4a") return "audio/mp4";
  if (extension === ".wav") return "audio/wav";
  if (extension === ".ogg") return "audio/ogg";
  if (extension === ".svg") return "image/svg+xml";
  return "application/octet-stream";
}

export function videoPosterSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360"><rect width="640" height="360" fill="#241F33"/><circle cx="320" cy="180" r="48" fill="#5B32C4"/><polygon points="310,156 348,180 310,204" fill="#fff"/><text x="320" y="270" text-anchor="middle" fill="#F1ECFC" font-size="22" font-family="Inter, sans-serif">Video memory</text></svg>`;
}

const allowedImages = new Map([
  ["image/jpeg", ".jpg"],
  ["image/png", ".png"],
  ["image/webp", ".webp"],
]);

const allowedAudio = new Map([
  ["audio/webm", ".webm"],
  ["audio/mpeg", ".mp3"],
  ["audio/mp4", ".m4a"],
  ["audio/wav", ".wav"],
  ["audio/ogg", ".ogg"],
]);

const allowedVideo = new Map([
  ["video/mp4", ".mp4"],
  ["video/webm", ".webm"],
  ["video/quicktime", ".mov"],
]);

export async function saveLocalImage(input: {
  ownerId: string;
  birthdayId?: string;
  file: File;
}) {
  return saveLocalMedia({ ...input, kind: "image" });
}

export async function saveLocalMedia(input: {
  ownerId: string;
  birthdayId?: string;
  file: File;
  kind?: "image" | "audio" | "video";
}) {
  const imageExt = allowedImages.get(input.file.type);
  const audioExt = allowedAudio.get(input.file.type);
  const videoExt = allowedVideo.get(input.file.type);
  const kind =
    input.kind ?? (videoExt ? "video" : audioExt ? "audio" : "image");

  if (kind === "audio") {
    if (!audioExt) throw new Error("Invalid file type. Only WebM, MP3, WAV, OGG and M4A are allowed");
  } else if (kind === "video") {
    if (!videoExt) throw new Error("Invalid file type. Only MP4, WebM and MOV are allowed");
  } else if (!imageExt) {
    throw new Error("Invalid file type. Only PNG, JPG and WebP are allowed");
  }

  const maxMb = kind === "video" ? limits.videoMaxMb : limits.photoMaxMb;
  if (input.file.size > maxMb * 1024 * 1024) {
    throw new Error(`File must be under ${maxMb} MB`);
  }

  const extension = kind === "audio" ? audioExt : kind === "video" ? videoExt : imageExt;
  if (!extension) throw new Error("Invalid file type");

  const bytes = Buffer.from(await input.file.arrayBuffer());
  const media = await prisma.userMedia.create({
    data: {
      ownerId: input.ownerId,
      birthdayId: input.birthdayId,
      mediaType: kind === "audio" ? "VOICE" : kind === "video" ? "VIDEO" : "IMAGE",
      url: "/uploads/pending",
      contentType: input.file.type,
      data: bytes,
    },
  });

  const directory = path.join(process.cwd(), "public", "uploads", input.ownerId);
  await mkdir(directory, { recursive: true });
  const filename = `${media.id}${extension}`;
  await writeFile(path.join(directory, filename), bytes);
  const url = `/api/media/file/${media.id}`;

  const posterUrl = kind === "video" ? `/api/media/file/${media.id}-poster` : undefined;
  const updated = await prisma.userMedia.update({
    where: { id: media.id },
    data: { url },
  });

  return {
    id: updated.id,
    url: updated.url,
    mediaType: updated.mediaType,
    ownerId: updated.ownerId,
    birthdayId: updated.birthdayId,
    createdAt: updated.createdAt,
    posterUrl,
  };
}

export async function readStoredMedia(idParam: string) {
  const requested = idParam.replace(/\.[a-z0-9]+$/i, "");
  if (requested.endsWith("-poster")) {
    const mediaId = requested.slice(0, -"-poster".length);
    const media = await prisma.userMedia.findUnique({ where: { id: mediaId }, select: { id: true, mediaType: true } });
    if (!media || media.mediaType !== "VIDEO") return null;
    return { body: Buffer.from(videoPosterSvg()), contentType: "image/svg+xml" };
  }

  const media = await prisma.userMedia.findUnique({ where: { id: requested } });
  if (!media) return null;

  if (media.data && media.data.byteLength > 0) {
    return { body: Buffer.from(media.data), contentType: mediaContentType(media.url, media.contentType) };
  }

  const fromDisk = await readDiskCopy(media);
  if (!fromDisk) return null;
  await prisma.userMedia
    .update({ where: { id: media.id }, data: { data: fromDisk.body, contentType: fromDisk.contentType } })
    .catch(() => undefined);
  return fromDisk;
}

async function readDiskCopy(media: { id: string; ownerId: string; url: string; contentType: string | null }) {
  const direct = mediaFilePath(media.url);
  if (direct) {
    const body = await readFile(direct).catch(() => null);
    if (body) return { body, contentType: mediaContentType(direct, media.contentType) };
  }
  const directory = path.join(process.cwd(), "public", "uploads", media.ownerId);
  const names = await readdir(directory).catch(() => [] as string[]);
  const match = names.find((name) => name.startsWith(`${media.id}.`));
  if (!match) return null;
  const body = await readFile(path.join(directory, match)).catch(() => null);
  if (!body) return null;
  return { body, contentType: mediaContentType(match, media.contentType) };
}

export async function deleteOwnedMedia(id: string, ownerId: string) {
  const media = await prisma.userMedia.findUnique({ where: { id } });
  if (!media) throw new NotFoundError("Media not found");
  assertOwner(ownerId, media.ownerId);
  const direct = mediaFilePath(media.url);
  if (direct) await unlink(direct).catch(() => undefined);
  const directory = path.join(process.cwd(), "public", "uploads", media.ownerId);
  const names = await readdir(directory).catch(() => [] as string[]);
  await Promise.all(
    names
      .filter((name) => name.startsWith(media.id))
      .map((name) => unlink(path.join(directory, name)).catch(() => undefined)),
  );
  await prisma.userMedia.delete({ where: { id } });
}
