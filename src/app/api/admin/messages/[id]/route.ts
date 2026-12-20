import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi } from "@/lib/auth";
import { mutateDb } from "@/lib/db";

const statusSchema = z.object({
  status: z.enum(["unread", "read", "archived"]),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req);
  if ("errorResponse" in auth) return auth.errorResponse;

  const { id } = await context.params;
  const body = await req.json().catch(() => null);
  const parsed = statusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const result = await mutateDb((db) => {
    const msg = db.messages.find((m) => m.id === id);
    if (!msg) return { error: "Message not found", status: 404 as const };
    msg.status = parsed.data.status;
    return { message: msg, status: 200 as const };
  });

  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }
  return NextResponse.json({ message: result.message });
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req);
  if ("errorResponse" in auth) return auth.errorResponse;

  const { id } = await context.params;
  const result = await mutateDb((db) => {
    const idx = db.messages.findIndex((m) => m.id === id);
    if (idx === -1) return { error: "Message not found", status: 404 as const };
    db.messages.splice(idx, 1);
    return { deleted: id, status: 200 as const };
  });

  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }
  return NextResponse.json({ deleted: result.deleted });
}
