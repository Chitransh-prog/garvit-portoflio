import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { readDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const auth = await requireAdminApi(req);
  if ("errorResponse" in auth) return auth.errorResponse;

  const db = await readDb();
  const publishedProjects = db.projects.filter((p) => p.published).length;
  const featuredProjects = db.projects.filter((p) => p.featured).length;
  const unreadMessages = db.messages.filter((m) => m.status === "unread").length;
  const publishedGallery = db.gallery.filter((g) => g.published).length;

  return NextResponse.json({
    stats: {
      totalProjects: db.projects.length,
      publishedProjects,
      featuredProjects,
      galleryCount: db.gallery.length,
      publishedGallery,
      testimonialsCount: db.testimonials.length,
      experienceCount: db.experience.length,
      skillsCount: db.skills.length,
      unreadMessages,
      totalMessages: db.messages.length,
    },
    recentProjects: [...db.projects]
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
      .slice(0, 5),
    recentMessages: [...db.messages]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 5),
  });
}
