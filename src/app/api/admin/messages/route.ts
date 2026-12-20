import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { readDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const auth = await requireAdminApi(req);
  if ("errorResponse" in auth) return auth.errorResponse;

  const db = await readDb();
  const messages = [...db.messages].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return NextResponse.json({ messages });
}
