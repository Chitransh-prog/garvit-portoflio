import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { mutateDb, readDb } from "@/lib/db";
import { projectInputSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req);
  if ("errorResponse" in auth) return auth.errorResponse;

  const { id } = await context.params;
  const db = await readDb();
  const project = db.projects.find((p) => p.id === id);
  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }
  return NextResponse.json({ project });
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req);
  if ("errorResponse" in auth) return auth.errorResponse;

  const { id } = await context.params;
  const body = await req.json().catch(() => null);
  const parsed = projectInputSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid project update", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  const result = await mutateDb((db) => {
    const idx = db.projects.findIndex((p) => p.id === id);
    if (idx === -1) {
      return { error: "Project not found", status: 404 as const };
    }

    if (parsed.data.slug) {
      const conflict = db.projects.some((p) => p.id !== id && p.slug === parsed.data.slug);
      if (conflict) {
        return { error: `Slug "${parsed.data.slug}" is already used`, status: 409 as const };
      }
    }

    const updated = {
      ...db.projects[idx],
      ...parsed.data,
      updatedAt: new Date().toISOString(),
    };
    db.projects[idx] = updated;
    return { project: updated, status: 200 as const };
  });

  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }
  return NextResponse.json({ project: result.project });
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req);
  if ("errorResponse" in auth) return auth.errorResponse;

  const { id } = await context.params;
  const result = await mutateDb((db) => {
    const idx = db.projects.findIndex((p) => p.id === id);
    if (idx === -1) {
      return { error: "Project not found", status: 404 as const };
    }
    const [removed] = db.projects.splice(idx, 1);
    db.projects
      .sort((a, b) => a.order - b.order)
      .forEach((p, i) => {
        p.order = i;
      });
    return { removed, status: 200 as const };
  });

  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }
  return NextResponse.json({ deleted: result.removed.id });
}
