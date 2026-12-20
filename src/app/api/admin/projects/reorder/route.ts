import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi } from "@/lib/auth";
import { mutateDb } from "@/lib/db";

const reorderSchema = z.object({
  orderedIds: z.array(z.string().min(1)).min(1),
});

export async function POST(req: NextRequest) {
  const auth = await requireAdminApi(req);
  if ("errorResponse" in auth) return auth.errorResponse;

  const body = await req.json().catch(() => null);
  const parsed = reorderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid orderedIds list" }, { status: 400 });
  }

  const projects = await mutateDb((db) => {
    const rank = new Map(parsed.data.orderedIds.map((id, idx) => [id, idx]));
    const fallbackStart = parsed.data.orderedIds.length;
    db.projects.forEach((p, i) => {
      p.order = rank.has(p.id) ? rank.get(p.id)! : fallbackStart + i;
    });
    return [...db.projects].sort((a, b) => a.order - b.order);
  });

  return NextResponse.json({ projects });
}
