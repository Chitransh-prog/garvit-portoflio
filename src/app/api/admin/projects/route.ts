import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { generateId, mutateDb, readDb } from "@/lib/db";
import { projectInputSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const auth = await requireAdminApi(req);
  if ("errorResponse" in auth) return auth.errorResponse;

  const db = await readDb();
  const projects = [...db.projects].sort((a, b) => a.order - b.order);
  return NextResponse.json({ projects });
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminApi(req);
  if ("errorResponse" in auth) return auth.errorResponse;

  const body = await req.json().catch(() => null);
  const parsed = projectInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid project data", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  const result = await mutateDb((db) => {
    const slugTaken = db.projects.some((p) => p.slug === parsed.data.slug);
    if (slugTaken) {
      return { error: `Slug "${parsed.data.slug}" is already used by another project`, status: 409 as const };
    }

    const now = new Date().toISOString();
    const maxOrder = db.projects.reduce((m, p) => Math.max(m, p.order), -1);
    const project = {
      id: generateId("proj"),
      ...parsed.data,
      order: parsed.data.order ?? maxOrder + 1,
      createdAt: now,
      updatedAt: now,
    };
    db.projects.push(project);
    return { project, status: 201 as const };
  });

  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }
  return NextResponse.json({ project: result.project }, { status: 201 });
}
