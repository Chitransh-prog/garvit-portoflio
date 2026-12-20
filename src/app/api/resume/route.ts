import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { UPLOADS_DIR } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const preview = req.nextUrl.searchParams.get("preview") === "1";
  const uploadedResume = path.join(UPLOADS_DIR, "resume.pdf");
  const bundledResume = path.join(
    process.cwd(),
    "public",
    "resume",
    "garvit-gupta-resume.pdf"
  );

  let file: Buffer | null = null;
  for (const candidate of [uploadedResume, bundledResume]) {
    try {
      file = await fs.readFile(candidate);
      break;
    } catch {
      // try fallback
    }
  }

  if (!file) {
    return NextResponse.json({ error: "Resume not found" }, { status: 404 });
  }

  return new NextResponse(new Uint8Array(file), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": preview
        ? 'inline; filename="Garvit-Gupta-Resume.pdf"'
        : 'attachment; filename="Garvit-Gupta-Resume.pdf"',
      "Cache-Control": "no-cache, must-revalidate",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
