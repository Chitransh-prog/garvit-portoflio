import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { generateId, mutateDb, readDb } from "@/lib/db";
import { galleryInputSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const auth = await requireAdminApi(req);
  if ("errorResponse" in auth) return auth.errorResponse;

  const db = await readDb();
  const items = [...db.gallery].sort((a, b) => a.order - b.order);
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminApi(req);
  if ("errorResponse" in auth) return auth.errorResponse;

  const body = await req.json().catch(() => null);
  const parsed = galleryInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid gallery item" },
      { status: 400 }
    );
  }

  const item = await mutateDb((db) => {
    const maxOrder = db.gallery.reduce((m, g) => Math.max(m, g.order), -1);
    const created = {
      id: generateId("gal"),
      ...parsed.data,
      order: parsed.data.order ?? maxOrder + 1,
      createdAt: new Date().toISOString(),
    };
    db.gallery.push(created);
    return created;
  });

  return NextResponse.json({ item }, { status: 201 });
}
