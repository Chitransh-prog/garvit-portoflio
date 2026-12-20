"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  Star,
  Pencil,
  Trash2,
  ArrowUp,
  ArrowDown,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  Loader2,
} from "lucide-react";
import type { Project } from "@/lib/types";

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "published" | "draft" | "featured">("all");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Project | null>(null);

  const loadProjects = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/projects");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load projects");
      setProjects(data.projects || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load projects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      if (filter === "published" && !p.published) return false;
      if (filter === "draft" && p.published) return false;
      if (filter === "featured" && !p.featured) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.slug.toLowerCase().includes(q) ||
          p.type.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [projects, query, filter]);

  const toggleFlag = async (project: Project, key: "published" | "featured") => {
    setBusyId(project.id);
    setError("");
    try {
      const res = await fetch(`/api/admin/projects/${project.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [key]: !project[key] }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Update failed");
      setProjects((prev) => prev.map((p) => (p.id === project.id ? data.project : p)));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed");
    } finally {
      setBusyId(null);
    }
  };

  const moveProject = async (index: number, dir: -1 | 1) => {
    const targetIdx = index + dir;
    if (targetIdx < 0 || targetIdx >= projects.length) return;
    const next = [...projects];
    [next[index], next[targetIdx]] = [next[targetIdx], next[index]];
    setProjects(next);
    try {
      const res = await fetch("/api/admin/projects/reorder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderedIds: next.map((p) => p.id) }),
      });
      if (!res.ok) throw new Error("Reorder failed");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not reorder");
      loadProjects();
    }
  };

  const duplicateProject = async (project: Project) => {
    setBusyId(project.id);
    setError("");
    try {
      const suffix = Math.random().toString(36).slice(2, 6);
      const res = await fetch("/api/admin/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: `${project.slug}-copy-${suffix}`,
          name: `${project.name} (Copy)`,
          type: project.type,
          figma: project.figma,
          color: project.color,
          tagline: project.tagline,
          challenge: project.challenge,
          approach: project.approach,
          screens: project.screens,
          cover: project.cover,
          images: project.images,
          tags: project.tags,
          platform: project.platform,
          tool: project.tool,
          flow: project.flow,
          details: project.details,
          featured: false,
          published: false,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Duplicate failed");
      setProjects((prev) => [...prev, data.project]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not duplicate");
    } finally {
      setBusyId(null);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setBusyId(deleteTarget.id);
    setError("");
    try {
      const res = await fetch(`/api/admin/projects/${deleteTarget.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Delete failed");
      setProjects((prev) => prev.filter((p) => p.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    } finally {
      setBusyId(null);
    }
  };

  const canReorder = filter === "all" && !query.trim();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Projects</h1>
          <p className="text-sm text-[#a5a5ae] mt-1">
            Create, edit, publish, feature, and reorder your portfolio case studies.
          </p>
        </div>
        <Link
          href="/admin/projects/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#ff8a3d] text-[#140600] font-semibold text-sm hover:brightness-110 transition"
        >
          <Plus className="w-4 h-4" />
          New Project
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <Search className="w-4 h-4 text-[#a5a5ae] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#15151a] border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#ff8a3d]"
          />
        </div>
        <div className="flex flex-wrap gap-1.5 bg-[#15151a] border border-white/10 p-1 rounded-xl">
          {(["all", "published", "draft", "featured"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition ${
                filter === tab
                  ? "bg-[#ff8a3d] text-[#140600]"
                  : "text-[#a5a5ae] hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-300">
          {error}
        </div>
      )}

      {loading ? (
        <div className="py-16 flex items-center justify-center gap-2 text-sm text-[#a5a5ae]">
          <Loader2 className="w-4 h-4 animate-spin" /> Loading projects...
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl bg-[#15151a] border border-white/10 p-12 text-center space-y-3">
          <p className="text-sm text-[#a5a5ae]">No matching projects found.</p>
          <Link
            href="/admin/projects/new"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#ff8a3d] text-[#140600] text-sm font-semibold"
          >
            <Plus className="w-4 h-4" /> Create first project
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((project, idx) => (
            <div
              key={project.id}
              className="rounded-2xl bg-[#15151a] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center gap-4 hover:border-white/20 transition"
            >
              <div
                className="w-full sm:w-28 h-20 rounded-xl overflow-hidden shrink-0 border border-white/10"
                style={{ backgroundColor: project.color }}
              >
                <img
                  src={project.cover}
                  alt={project.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-base font-bold text-white truncate">
                    {project.name}
                  </span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white/[0.06] text-[#a5a5ae]">
                    {project.type}
                  </span>
                  <span
                    className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                      project.published
                        ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                        : "bg-zinc-500/15 text-zinc-300 border border-zinc-500/30"
                    }`}
                  >
                    {project.published ? "Published" : "Draft"}
                  </span>
                </div>
                <p className="text-xs text-[#a5a5ae] mt-1 line-clamp-1">
                  {project.tagline}
                </p>
                <div className="flex flex-wrap items-center gap-3 mt-1.5 text-[11px] text-[#a5a5ae]/80">
                  <span>/{project.slug}</span>
                  <span>·</span>
                  <span>{project.images.length} images</span>
                  <span>·</span>
                  <span>{project.flow.length} flow steps</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                {canReorder && (
                  <>
                    <button
                      type="button"
                      onClick={() => moveProject(idx, -1)}
                      disabled={idx === 0}
                      title="Move up"
                      className="p-2 rounded-lg border border-white/10 text-[#a5a5ae] hover:text-white hover:bg-white/10 disabled:opacity-30"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveProject(idx, 1)}
                      disabled={idx === projects.length - 1}
                      title="Move down"
                      className="p-2 rounded-lg border border-white/10 text-[#a5a5ae] hover:text-white hover:bg-white/10 disabled:opacity-30"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => toggleFlag(project, "featured")}
                  disabled={busyId === project.id}
                  title={project.featured ? "Remove from home Featured" : "Feature on home"}
                  className={`p-2 rounded-lg border transition ${
                    project.featured
                      ? "border-[#ff8a3d]/40 bg-[#ff8a3d]/15 text-[#ff8a3d]"
                      : "border-white/10 text-[#a5a5ae] hover:text-white hover:bg-white/10"
                  }`}
                >
                  <Star className={`w-4 h-4 ${project.featured ? "fill-[#ff8a3d]" : ""}`} />
                </button>

                <button
                  type="button"
                  onClick={() => toggleFlag(project, "published")}
                  disabled={busyId === project.id}
                  title={project.published ? "Unpublish (move to Draft)" : "Publish"}
                  className="p-2 rounded-lg border border-white/10 text-[#a5a5ae] hover:text-white hover:bg-white/10"
                >
                  {project.published ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>

                <button
                  type="button"
                  onClick={() => duplicateProject(project)}
                  disabled={busyId === project.id}
                  title="Duplicate project"
                  className="p-2 rounded-lg border border-white/10 text-[#a5a5ae] hover:text-white hover:bg-white/10"
                >
                  <Copy className="w-4 h-4" />
                </button>

                {project.published && (
                  <Link
                    href={`/${project.slug}`}
                    target="_blank"
                    title="Preview live page"
                    className="p-2 rounded-lg border border-white/10 text-[#a5a5ae] hover:text-white hover:bg-white/10"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Link>
                )}

                <Link
                  href={`/admin/projects/${project.id}`}
                  title="Edit project"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#ff8a3d] text-[#140600] font-semibold text-xs hover:brightness-110 transition"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Edit
                </Link>

                <button
                  type="button"
                  onClick={() => setDeleteTarget(project)}
                  title="Delete project"
                  className="p-2 rounded-lg border border-red-500/20 text-red-400 hover:bg-red-500/10"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-[#15151a] border border-white/10 rounded-2xl max-w-md w-full p-6 space-y-4">
            <h3 className="text-lg font-bold text-white">Delete project?</h3>
            <p className="text-sm text-[#a5a5ae]">
              Are you sure you want to delete{" "}
              <span className="text-white font-semibold">{deleteTarget.name}</span>? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl text-sm border border-white/10 text-[#a5a5ae] hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                disabled={busyId === deleteTarget.id}
                className="px-4 py-2 rounded-xl text-sm font-semibold bg-red-500 text-white hover:bg-red-600 disabled:opacity-50"
              >
                {busyId === deleteTarget.id ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
