import { readdir, stat } from "fs/promises";
import path from "path";

async function folderSummary(relative: string) {
  const directory = path.join(process.cwd(), relative);
  try {
    const names = await readdir(directory);
    let bytes = 0;
    const files = [];
    for (const name of names) {
      if (name.startsWith(".")) continue;
      const info = await stat(path.join(directory, name)).catch(() => null);
      if (!info) continue;
      bytes += info.size;
      files.push({
        name,
        bytes: info.size,
        updatedAt: info.mtime.toISOString(),
        directory: info.isDirectory(),
      });
    }
    return { path: relative, bytes, files: files.slice(0, 50), count: files.length };
  } catch {
    return { path: relative, bytes: 0, files: [], count: 0 };
  }
}

export async function storageOverview() {
  const uploads = await folderSummary(path.join("public", "uploads"));
  const exportsDir = await folderSummary(path.join("public", "exports"));
  const backups = await folderSummary("backups");
  return {
    uploads,
    exports: exportsDir,
    backups,
    totalBytes: uploads.bytes + exportsDir.bytes + backups.bytes,
  };
}
