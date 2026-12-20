import fs from "node:fs/promises";
import path from "node:path";
import { PUBLIC_IMAGES_DIR, UPLOADS_DIR } from "./db";

export interface MediaAsset {
  filename: string;
  url: string;
  source: "builtin" | "uploaded";
  size: number;
  updatedAt: string;
}

const IMAGE_EXT_REGEX = /\.(jpe?g|png|webp|gif|avif|svg)$/i;

export async function listMediaAssets(): Promise<MediaAsset[]> {
  const assets: MediaAsset[] = [];

  try {
    const uploadedFiles = await fs.readdir(UPLOADS_DIR);
    for (const file of uploadedFiles) {
      if (!IMAGE_EXT_REGEX.test(file)) continue;
      const stat = await fs.stat(path.join(UPLOADS_DIR, file));
      assets.push({
        filename: file,
        url: `/api/media/${encodeURIComponent(file)}`,
        source: "uploaded",
        size: stat.size,
        updatedAt: stat.mtime.toISOString(),
      });
    }
  } catch {
    // uploads dir may not exist yet
  }

  try {
    const builtinFiles = await fs.readdir(PUBLIC_IMAGES_DIR);
    for (const file of builtinFiles) {
      if (!IMAGE_EXT_REGEX.test(file)) continue;
      const stat = await fs.stat(path.join(PUBLIC_IMAGES_DIR, file));
      assets.push({
        filename: file,
        url: `/images/${encodeURIComponent(file)}`,
        source: "builtin",
        size: stat.size,
        updatedAt: stat.mtime.toISOString(),
      });
    }
  } catch {
    // ignore
  }

  return assets.sort((a, b) => {
    if (a.source !== b.source) return a.source === "uploaded" ? -1 : 1;
    return b.updatedAt.localeCompare(a.updatedAt);
  });
}

export function isSafeFilename(name: string): boolean {
  if (!name || name.includes("..") || name.includes("/") || name.includes("\\")) return false;
  return /^[a-zA-Z0-9._-]+$/.test(name);
}

export function mimeTypeForExt(ext: string): string {
  switch (ext.toLowerCase()) {
    case ".jpg":
    case ".jpeg":
      return "image/jpeg";
    case ".png":
      return "image/png";
    case ".webp":
      return "image/webp";
    case ".gif":
      return "image/gif";
    case ".avif":
      return "image/avif";
    case ".svg":
      return "image/svg+xml";
    default:
      return "application/octet-stream";
  }
}
