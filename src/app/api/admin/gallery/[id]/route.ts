import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { mutateDb } from "@/lib/db";
import { galleryInputSchema } from "@/lib/validation";

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req);
  if ("errorResponse" in auth) return auth.errorResponse;

  const { id } = await context.params;
  const body = await req.json().catch(() => null);
  const parsed = galleryInputSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid gallery update" },
      { status: 400 }
    );
  }

  const result = await mutateDb((db) => {
    const idx = db.gallery.findIndex((g) => g.id === id);
    if (idx === -1) return { error: "Gallery item not found", status: 404 as const };
    db.gallery[idx] = { ...db.gallery[idx], ...parsed.data };
    return { item: db.gallery[idx], status: 200 as const };
  });

  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }
  return NextResponse.json({ item: result.item });
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req);
  if ("errorResponse" in auth) return auth.errorResponse;

  const { id } = await context.params;
  const result = await mutateDb((db) => {
    const idx = db.gallery.findIndex((g) => g.id === id);
    if (idx === -1) return { error: "Gallery item not found", status: 404 as const };
    const [removed] = db.gallery.splice(idx, 1);
    db.gallery
      .sort((a, b) => a.order - b.order)
      .forEach((g, i) => {
        g.order = i;
      });
    return { removed, status: 200 as const };
  });

  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }
  return NextResponse.json({ deleted: result.removed.id });
}
