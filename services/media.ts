import { mkdir, unlink, writeFile } from "fs/promises";
import path from "path";
import { prisma } from "@/lib/db";
import { assertOwner, NotFoundError } from "@/lib/permissions";
import { limits } from "@/config/limits";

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

  const media = await prisma.userMedia.create({
    data: {
      ownerId: input.ownerId,
      birthdayId: input.birthdayId,
      mediaType: kind === "audio" ? "VOICE" : kind === "video" ? "VIDEO" : "IMAGE",
      url: "/uploads/pending",
    },
  });

  const directory = path.join(process.cwd(), "public", "uploads", input.ownerId);
  await mkdir(directory, { recursive: true });
  const filename = `${media.id}${extension}`;
  const filePath = path.join(directory, filename);
  await writeFile(filePath, Buffer.from(await input.file.arrayBuffer()));
  const url = `/uploads/${input.ownerId}/${filename}`;

  let posterUrl: string | undefined;
  if (kind === "video") {
    posterUrl = await writeVideoPoster(directory, media.id);
  }

  const updated = await prisma.userMedia.update({
    where: { id: media.id },
    data: { url },
  });

  return { ...updated, posterUrl };
}

async function writeVideoPoster(directory: string, mediaId: string) {
  const posterName = `${mediaId}-poster.svg`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360"><rect width="640" height="360" fill="#241F33"/><circle cx="320" cy="180" r="48" fill="#5B32C4"/><polygon points="310,156 348,180 310,204" fill="#fff"/><text x="320" y="270" text-anchor="middle" fill="#F1ECFC" font-size="22" font-family="Inter, sans-serif">Video memory</text></svg>`;
  await writeFile(path.join(directory, posterName), svg);
  const ownerFolder = path.basename(directory);
  return `/uploads/${ownerFolder}/${posterName}`;
}

export async function deleteOwnedMedia(id: string, ownerId: string) {
  const media = await prisma.userMedia.findUnique({ where: { id } });
  if (!media) throw new NotFoundError("Media not found");
  assertOwner(ownerId, media.ownerId);
  if (media.url.startsWith("/uploads/")) {
    const filePath = path.join(process.cwd(), "public", media.url.replace(/^\//, ""));
    await unlink(filePath).catch(() => undefined);
  }
  await prisma.userMedia.delete({ where: { id } });
}
