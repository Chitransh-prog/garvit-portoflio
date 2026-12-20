import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { mutateDb, UPLOADS_DIR } from "@/lib/db";

export const dynamic = "force-dynamic";

const MAX_PDF_SIZE = 15 * 1024 * 1024; // 15MB

export async function POST(req: NextRequest) {
  const auth = await requireAdminApi(req);
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Please select a PDF file" }, { status: 400 });
    }
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      return NextResponse.json({ error: "Only PDF files are allowed" }, { status: 400 });
    }
    if (file.size === 0 || file.size > MAX_PDF_SIZE) {
      return NextResponse.json(
        { error: "PDF file must be between 1 byte and 15MB" },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    // Verify PDF magic header (%PDF-)
    if (buffer.subarray(0, 5).toString("ascii") !== "%PDF-") {
      return NextResponse.json({ error: "Invalid PDF file content" }, { status: 400 });
    }

    await fs.mkdir(UPLOADS_DIR, { recursive: true });
    await fs.writeFile(path.join(UPLOADS_DIR, "resume.pdf"), buffer);

    await mutateDb((db) => {
      db.settings.resumeUrl = "/api/resume";
    });

    return NextResponse.json({
      url: "/api/resume",
      size: buffer.length,
      message: "Resume PDF updated live",
    });
  } catch (err) {
    console.error("Resume upload error:", err);
    return NextResponse.json({ error: "Failed to upload resume" }, { status: 500 });
  }
}
