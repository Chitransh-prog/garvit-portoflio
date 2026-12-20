import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { getServerAdminSession } from "@/lib/auth";
import { readDb, toPublicAdmin } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Console",
  robots: { index: false, follow: false, nocache: true },
};

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const db = await readDb();
  const admin = db.admins.find((a) => a.id === session.sub);
  if (!admin) {
    redirect("/admin/login");
  }

  const unreadCount = db.messages.filter((m) => m.status === "unread").length;

  return (
    <AdminShell user={toPublicAdmin(admin)} unreadCount={unreadCount}>
      {children}
    </AdminShell>
  );
}
