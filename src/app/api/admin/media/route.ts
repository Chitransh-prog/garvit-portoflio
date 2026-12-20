import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { UPLOADS_DIR } from "@/lib/db";
import { isSafeFilename, listMediaAssets } from "@/lib/media";

export const dynamic = "force-dynamic";

const ALLOWED_MIME_EXT: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "image/avif": ".avif",
};

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export async function GET(req: NextRequest) {
  const auth = await requireAdminApi(req);
  if ("errorResponse" in auth) return auth.errorResponse;

  const assets = await listMediaAssets();
  return NextResponse.json({ assets });
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminApi(req);
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const formData = await req.formData();
    const files = formData.getAll("file").filter((entry): entry is File => entry instanceof File);

    if (files.length === 0) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    await fs.mkdir(UPLOADS_DIR, { recursive: true });
    const uploaded: { filename: string; url: string; size: number }[] = [];

    for (const file of files) {
      const ext = ALLOWED_MIME_EXT[file.type];
      if (!ext) {
        return NextResponse.json(
          { error: `Unsupported file type: ${file.type || "unknown"}. Use JPG, PNG, WEBP, GIF, or AVIF.` },
          { status: 400 }
        );
      }
      if (file.size === 0 || file.size > MAX_FILE_SIZE) {
        return NextResponse.json(
          { error: `File "${file.name}" must be between 1 byte and 10MB.` },
          { status: 400 }
        );
      }

      const base = path
        .basename(file.name, path.extname(file.name))
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
        .slice(0, 40) || "asset";

      const filename = `${base}-${crypto.randomUUID().slice(0, 8)}${ext}`;
      const buffer = Buffer.from(await file.arrayBuffer());
      await fs.writeFile(path.join(UPLOADS_DIR, filename), buffer);

      uploaded.push({
        filename,
        url: `/api/media/${encodeURIComponent(filename)}`,
        size: file.size,
      });
    }

    return NextResponse.json({
      uploaded,
      url: uploaded[0].url,
      filename: uploaded[0].filename,
    }, { status: 201 });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAdminApi(req);
  if ("errorResponse" in auth) return auth.errorResponse;

  const { searchParams } = new URL(req.url);
  const filename = searchParams.get("filename") || "";

  if (!isSafeFilename(filename)) {
    return NextResponse.json({ error: "Invalid filename" }, { status: 400 });
  }

  try {
    await fs.unlink(path.join(UPLOADS_DIR, filename));
    return NextResponse.json({ deleted: filename });
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code === "ENOENT") {
      return NextResponse.json({ error: "Uploaded file not found (built-in assets cannot be deleted)" }, { status: 404 });
    }
    return NextResponse.json({ error: "Could not delete file" }, { status: 500 });
  }
}
