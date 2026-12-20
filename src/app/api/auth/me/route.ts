import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { readDb, toPublicAdmin } from "@/lib/db";

export async function GET(req: NextRequest) {
  const auth = await requireAdminApi(req);
  if ("errorResponse" in auth) return auth.errorResponse;

  const db = await readDb();
  const admin = db.admins.find((a) => a.id === auth.session.sub);
  if (!admin) {
    return NextResponse.json({ error: "Account not found" }, { status: 401 });
  }

  return NextResponse.json({ user: toPublicAdmin(admin) });
}
