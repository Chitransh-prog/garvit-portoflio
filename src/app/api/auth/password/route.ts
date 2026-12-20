import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi, setAuthCookie, signAdminToken } from "@/lib/auth";
import { hashPassword, mutateDb, toPublicAdmin, verifyPassword } from "@/lib/db";
import { passwordUpdateSchema } from "@/lib/validation";

export async function PUT(req: NextRequest) {
  const auth = await requireAdminApi(req);
  if ("errorResponse" in auth) return auth.errorResponse;

  const body = await req.json().catch(() => null);
  const parsed = passwordUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid account update payload" },
      { status: 400 }
    );
  }

  try {
    const result = await mutateDb(async (db) => {
      const admin = db.admins.find((a) => a.id === auth.session.sub);
      if (!admin) {
        return { error: "Account not found", status: 404 as const };
      }

      const ok = await verifyPassword(parsed.data.currentPassword, admin.passwordHash);
      if (!ok) {
        return { error: "Current password is incorrect", status: 403 as const };
      }

      if (parsed.data.email) {
        const nextEmail = parsed.data.email.toLowerCase();
        const conflict = db.admins.find((a) => a.id !== admin.id && a.email.toLowerCase() === nextEmail);
        if (conflict) {
          return { error: "Email is already in use", status: 409 as const };
        }
        admin.email = nextEmail;
      }

      if (parsed.data.name) {
        admin.name = parsed.data.name;
      }

      if (parsed.data.newPassword) {
        admin.passwordHash = await hashPassword(parsed.data.newPassword);
      }

      admin.updatedAt = new Date().toISOString();
      return { admin: toPublicAdmin(admin), status: 200 as const };
    });

    if ("error" in result) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    const token = await signAdminToken({
      sub: result.admin.id,
      email: result.admin.email,
      name: result.admin.name,
      role: result.admin.role,
    });

    const res = NextResponse.json({ user: result.admin, message: "Account updated" });
    setAuthCookie(res, token, req);
    return res;
  } catch (err) {
    console.error("Account update error:", err);
    return NextResponse.json({ error: "Failed to update account" }, { status: 500 });
  }
}
