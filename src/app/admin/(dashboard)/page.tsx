import Link from "next/link";
import {
  FolderKanban,
  Images,
  Mail,
  Plus,
  Star,
  Quote,
  Briefcase,
  ArrowRight,
} from "lucide-react";
import { readDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const db = await readDb();
  const publishedProjects = db.projects.filter((p) => p.published).length;
  const featuredProjects = db.projects.filter((p) => p.featured).length;
  const unreadMessages = db.messages.filter((m) => m.status === "unread").length;
  const recentProjects = [...db.projects]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 5);
  const recentMessages = [...db.messages]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 4);

  const cards = [
    {
      label: "Projects",
      value: db.projects.length,
      sub: `${publishedProjects} published · ${featuredProjects} featured`,
      icon: FolderKanban,
      href: "/admin/projects",
    },
    {
      label: "Gallery Pieces",
      value: db.gallery.length,
      sub: `${db.gallery.filter((g) => g.published).length} visible on site`,
      icon: Images,
      href: "/admin/gallery",
    },
    {
      label: "Inbox Messages",
      value: db.messages.length,
      sub: unreadMessages > 0 ? `${unreadMessages} unread` : "All caught up",
      icon: Mail,
      href: "/admin/messages",
    },
    {
      label: "Testimonials",
      value: db.testimonials.length,
      sub: `${db.experience.length} roles · ${db.skills.length} skills`,
      icon: Quote,
      href: "/admin/content",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-sm text-[#a5a5ae] mt-1">
            Publish case studies, manage branding galleries, and update portfolio copy.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/admin/projects/new"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#ff8a3d] text-[#140600] font-semibold text-sm hover:brightness-110 transition"
          >
            <Plus className="w-4 h-4" />
            New Project
          </Link>
          <Link
            href="/admin/gallery"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-white font-medium text-sm hover:bg-white/10 transition"
          >
            <Images className="w-4 h-4" />
            Manage Gallery
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="group rounded-2xl bg-[#15151a] border border-white/10 p-5 hover:border-[#ff8a3d]/50 transition"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#a5a5ae] uppercase tracking-wider">
                  {card.label}
                </span>
                <span className="h-9 w-9 rounded-xl bg-[#ff8a3d]/10 text-[#ff8a3d] grid place-items-center group-hover:bg-[#ff8a3d] group-hover:text-[#140600] transition">
                  <Icon className="w-4 h-4" />
                </span>
              </div>
              <div className="text-3xl font-extrabold mt-3 tracking-tight">
                {card.value}
              </div>
              <div className="text-xs text-[#a5a5ae] mt-1">{card.sub}</div>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Projects */}
        <div className="lg:col-span-2 rounded-2xl bg-[#15151a] border border-white/10 overflow-hidden">
          <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
            <h2 className="text-sm font-bold flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#ff8a3d]" />
              Recent Projects
            </h2>
            <Link
              href="/admin/projects"
              className="text-xs font-semibold text-[#ff8a3d] inline-flex items-center gap-1 hover:underline"
            >
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="divide-y divide-white/[0.06]">
            {recentProjects.map((project) => (
              <Link
                key={project.id}
                href={`/admin/projects/${project.id}`}
                className="flex items-center gap-4 px-5 py-3.5 hover:bg-white/[0.03] transition"
              >
                <div
                  className="w-14 h-10 rounded-lg overflow-hidden shrink-0 border border-white/10"
                  style={{ backgroundColor: project.color }}
                >
                  <img
                    src={project.cover}
                    alt={project.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-white truncate">
                      {project.name}
                    </span>
                    {project.featured && (
                      <Star className="w-3.5 h-3.5 text-[#ff8a3d] fill-[#ff8a3d] shrink-0" />
                    )}
                  </div>
                  <div className="text-xs text-[#a5a5ae] truncate">
                    {project.type} · /{project.slug}
                  </div>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold shrink-0 ${
                    project.published
                      ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                      : "bg-zinc-500/15 text-zinc-300 border border-zinc-500/30"
                  }`}
                >
                  {project.published ? "Published" : "Draft"}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Messages */}
        <div className="rounded-2xl bg-[#15151a] border border-white/10 overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
            <h2 className="text-sm font-bold flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#ff8a3d]" />
              Recent Messages
            </h2>
            <Link
              href="/admin/messages"
              className="text-xs font-semibold text-[#ff8a3d] inline-flex items-center gap-1 hover:underline"
            >
              Inbox <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          {recentMessages.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#a5a5ae] flex-1 flex flex-col items-center justify-center">
              <Mail className="w-7 h-7 opacity-40 mb-2" />
              <p>No messages yet.</p>
              <p className="text-xs mt-1 text-[#a5a5ae]/70">
                Submissions from /contact appear here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-white/[0.06]">
              {recentMessages.map((msg) => (
                <Link
                  key={msg.id}
                  href="/admin/messages"
                  className="block px-5 py-3.5 hover:bg-white/[0.03] transition"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold truncate">{msg.name}</span>
                    {msg.status === "unread" && (
                      <span className="w-2 h-2 rounded-full bg-[#ff8a3d] shrink-0" />
                    )}
                  </div>
                  <div className="text-xs text-[#a5a5ae] truncate mt-0.5">{msg.subject}</div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
