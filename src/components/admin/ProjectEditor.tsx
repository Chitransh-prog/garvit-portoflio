"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft,
  Save,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Image as ImageIcon,
  ExternalLink,
  Loader2,
  X,
} from "lucide-react";
import type { Project, ProjectFlowStep } from "@/lib/types";
import { MediaPickerModal } from "./MediaPickerModal";

function toSlug(val: string) {
  return val
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

const COLOR_SWATCHES = [
  "#1f4a2c",
  "#2f6bff",
  "#7c4dff",
  "#1f7a4d",
  "#ee6c1a",
  "#2b2b2b",
  "#ff2d12",
  "#e11d1d",
  "#2563ff",
  "#ff8a3d",
];

export function ProjectEditor({ initial }: { initial?: Project }) {
  const router = useRouter();
  const isNew = !initial;

  const [name, setName] = useState(initial?.name || "");
  const [slug, setSlug] = useState(initial?.slug || "");
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [type, setType] = useState(initial?.type || "Web app");
  const [platform, setPlatform] = useState(initial?.platform || "Web");
  const [screens, setScreens] = useState(initial?.screens || "1 dashboard");
  const [tool, setTool] = useState(initial?.tool || "Figma");
  const [color, setColor] = useState(initial?.color || "#ff8a3d");
  const [figma, setFigma] = useState(initial?.figma || "");
  const [tagline, setTagline] = useState(initial?.tagline || "");
  const [challenge, setChallenge] = useState(initial?.challenge || "");
  const [approach, setApproach] = useState(initial?.approach || "");
  const [cover, setCover] = useState(initial?.cover || "/images/job.jpg");
  const [images, setImages] = useState<string[]>(initial?.images || []);
  const [tags, setTags] = useState<string[]>(initial?.tags || []);
  const [tagInput, setTagInput] = useState("");
  const [details, setDetails] = useState<string[]>(initial?.details || []);
  const [detailInput, setDetailInput] = useState("");
  const [flow, setFlow] = useState<ProjectFlowStep[]>(
    initial?.flow || [{ t: "Discovery", d: "Understanding goals and user flows." }]
  );
  const [published, setPublished] = useState(initial?.published ?? true);
  const [featured, setFeatured] = useState(initial?.featured ?? false);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [savedMsg, setSavedMsg] = useState("");
  const [mediaMode, setMediaMode] = useState<null | "cover" | "gallery">(null);

  const handleNameChange = (val: string) => {
    setName(val);
    if (!slugTouched) setSlug(toSlug(val));
  };

  const addTag = () => {
    const clean = tagInput.trim();
    if (!clean || tags.includes(clean)) return;
    setTags((prev) => [...prev, clean]);
    setTagInput("");
  };

  const addDetail = () => {
    const clean = detailInput.trim();
    if (!clean) return;
    setDetails((prev) => [...prev, clean]);
    setDetailInput("");
  };

  const moveItem = <T,>(arr: T[], idx: number, dir: -1 | 1): T[] => {
    const target = idx + dir;
    if (target < 0 || target >= arr.length) return arr;
    const copy = [...arr];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    return copy;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSavedMsg("");

    const payload = {
      name,
      slug,
      type,
      platform,
      screens,
      tool,
      color,
      figma,
      tagline,
      challenge,
      approach,
      cover,
      images: images.length > 0 ? images : [cover],
      tags,
      details,
      flow: flow.filter((f) => f.t.trim() && f.d.trim()),
      published,
      featured,
    };

    try {
      const res = await fetch(
        isNew ? "/api/admin/projects" : `/api/admin/projects/${initial.id}`,
        {
          method: isNew ? "POST" : "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not save project");
      }

      if (isNew) {
        router.push(`/admin/projects/${data.project.id}`);
        router.refresh();
      } else {
        setSavedMsg("Project saved and synced to live site.");
        router.refresh();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/projects"
            className="p-2 rounded-xl border border-white/10 text-[#a5a5ae] hover:text-white hover:bg-white/10"
            aria-label="Back to projects"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
              {isNew ? "Create New Project" : `Edit: ${initial.name}`}
            </h1>
            <p className="text-xs text-[#a5a5ae]">
              /{slug || "project-slug"}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {!isNew && published && (
            <Link
              href={`/${slug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/10 text-xs font-semibold text-white hover:bg-white/10"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              View Live
            </Link>
          )}
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#ff8a3d] text-[#140600] font-bold text-sm hover:brightness-110 transition disabled:opacity-60"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {saving ? "Saving..." : isNew ? "Publish Project" : "Save Changes"}
          </button>
        </div>
      </div>

      {error && (
        <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-300">
          {error}
        </div>
      )}
      {savedMsg && (
        <div className="px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-sm text-emerald-300">
          {savedMsg}
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Main Column */}
        <div className="xl:col-span-2 space-y-6">
          {/* Core Info */}
          <div className="rounded-2xl bg-[#15151a] border border-white/10 p-5 space-y-4">
            <h2 className="text-sm font-bold text-white">Case Study Basics</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">
                  Project Name *
                </label>
                <input
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  required
                  placeholder="e.g. Sarvasva Naturals"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0b0b0e] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff8a3d]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">
                  URL Slug *
                </label>
                <input
                  value={slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setSlug(toSlug(e.target.value));
                  }}
                  required
                  placeholder="sarvasva-naturals"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0b0b0e] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff8a3d]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">
                  Type / Category *
                </label>
                <input
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  required
                  placeholder="Branding, Web app, Mobile app..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0b0b0e] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff8a3d]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">
                  Platform *
                </label>
                <input
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                  required
                  placeholder="Web, Mobile, Print and packaging..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0b0b0e] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff8a3d]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">
                  Scope / Screens *
                </label>
                <input
                  value={screens}
                  onChange={(e) => setScreens(e.target.value)}
                  required
                  placeholder="10+ screens"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0b0b0e] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff8a3d]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">
                  Primary Tool
                </label>
                <input
                  value={tool}
                  onChange={(e) => setTool(e.target.value)}
                  placeholder="Figma"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0b0b0e] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff8a3d]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">
                Figma Path or Full URL
              </label>
              <input
                value={figma}
                onChange={(e) => setFigma(e.target.value)}
                placeholder="FnFBDrH3xeNUpwFMjTGp5s/Sarvasva-Naturals or https://www.figma.com/design/..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0b0b0e] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff8a3d]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">
                Tagline *
              </label>
              <textarea
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                required
                rows={2}
                placeholder="Short one-line summary shown on project cards and hero."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0b0b0e] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff8a3d]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">
                  Goal / Challenge *
                </label>
                <textarea
                  value={challenge}
                  onChange={(e) => setChallenge(e.target.value)}
                  required
                  rows={3}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0b0b0e] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff8a3d]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">
                  Approach / Solution *
                </label>
                <textarea
                  value={approach}
                  onChange={(e) => setApproach(e.target.value)}
                  required
                  rows={3}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0b0b0e] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff8a3d]"
                />
              </div>
            </div>
          </div>

          {/* Interactive Flow Steps */}
          <div className="rounded-2xl bg-[#15151a] border border-white/10 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-white">Walk Through the Flow</h2>
                <p className="text-xs text-[#a5a5ae]">Interactive step tabs on the case study page.</p>
              </div>
              <button
                type="button"
                onClick={() => setFlow((prev) => [...prev, { t: "", d: "" }])}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.06] border border-white/10 text-xs font-semibold text-white hover:bg-white/10"
              >
                <Plus className="w-3.5 h-3.5" /> Add Step
              </button>
            </div>

            <div className="space-y-3">
              {flow.map((step, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-[#0b0b0e] border border-white/10 flex gap-3"
                >
                  <span className="h-7 w-7 rounded-full bg-[#ff8a3d]/15 text-[#ff8a3d] text-xs font-bold grid place-items-center shrink-0 mt-1">
                    {idx + 1}
                  </span>
                  <div className="flex-1 space-y-2">
                    <input
                      value={step.t}
                      onChange={(e) =>
                        setFlow((prev) =>
                          prev.map((s, i) => (i === idx ? { ...s, t: e.target.value } : s))
                        )
                      }
                      placeholder="Step title (e.g. Onboarding)"
                      className="w-full px-3 py-2 rounded-lg bg-[#15151a] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff8a3d]"
                    />
                    <input
                      value={step.d}
                      onChange={(e) =>
                        setFlow((prev) =>
                          prev.map((s, i) => (i === idx ? { ...s, d: e.target.value } : s))
                        )
                      }
                      placeholder="Step description"
                      className="w-full px-3 py-2 rounded-lg bg-[#15151a] border border-white/10 text-xs text-white focus:outline-none focus:border-[#ff8a3d]"
                    />
                  </div>
                  <div className="flex flex-col gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => setFlow((prev) => moveItem(prev, idx, -1))}
                      disabled={idx === 0}
                      className="p-1.5 rounded-lg border border-white/10 text-[#a5a5ae] hover:text-white disabled:opacity-30"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setFlow((prev) => moveItem(prev, idx, 1))}
                      disabled={idx === flow.length - 1}
                      className="p-1.5 rounded-lg border border-white/10 text-[#a5a5ae] hover:text-white disabled:opacity-30"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setFlow((prev) => prev.filter((_, i) => i !== idx))}
                      className="p-1.5 rounded-lg border border-red-500/20 text-red-400 hover:bg-red-500/10"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tags & Design Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-[#15151a] border border-white/10 p-5 space-y-3">
              <h2 className="text-sm font-bold text-white">Tags</h2>
              <div className="flex gap-2">
                <input
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addTag();
                    }
                  }}
                  placeholder="Add tag..."
                  className="flex-1 px-3 py-2 rounded-xl bg-[#0b0b0e] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff8a3d]"
                />
                <button
                  type="button"
                  onClick={addTag}
                  className="px-3 py-2 rounded-xl bg-white/[0.08] text-sm font-semibold hover:bg-white/15"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#ff8a3d]/15 border border-[#ff8a3d]/30 text-xs text-[#ff8a3d]"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => setTags((prev) => prev.filter((t) => t !== tag))}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#15151a] border border-white/10 p-5 space-y-3">
              <h2 className="text-sm font-bold text-white">Design Details</h2>
              <div className="flex gap-2">
                <input
                  value={detailInput}
                  onChange={(e) => setDetailInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addDetail();
                    }
                  }}
                  placeholder="Add detail card..."
                  className="flex-1 px-3 py-2 rounded-xl bg-[#0b0b0e] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff8a3d]"
                />
                <button
                  type="button"
                  onClick={addDetail}
                  className="px-3 py-2 rounded-xl bg-white/[0.08] text-sm font-semibold hover:bg-white/15"
                >
                  Add
                </button>
              </div>
              <div className="space-y-1.5">
                {details.map((d, i) => (
                  <div
                    key={`${d}-${i}`}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#0b0b0e] border border-white/10 text-xs"
                  >
                    <span className="truncate">{d}</span>
                    <button
                      type="button"
                      onClick={() => setDetails((prev) => prev.filter((_, idx) => idx !== i))}
                      className="text-red-400 hover:text-red-300"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Gallery Images */}
          <div className="rounded-2xl bg-[#15151a] border border-white/10 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-white">Case Study Gallery</h2>
                <p className="text-xs text-[#a5a5ae]">Screens shown in the bottom horizontal carousel.</p>
              </div>
              <button
                type="button"
                onClick={() => setMediaMode("gallery")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#ff8a3d] text-[#140600] text-xs font-bold hover:brightness-110"
              >
                <ImageIcon className="w-3.5 h-3.5" /> Add Image
              </button>
            </div>
            {images.length === 0 ? (
              <p className="text-xs text-[#a5a5ae]">
                No extra images yet — cover image will be used by default.
              </p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {images.map((src, idx) => (
                  <div
                    key={`${src}-${idx}`}
                    className="relative group rounded-xl overflow-hidden border border-white/10 bg-[#0b0b0e] aspect-[4/3]"
                  >
                    <img src={src} alt={`Slide ${idx + 1}`} className="w-full h-full object-cover" />
                    <div className="absolute inset-x-0 bottom-0 p-1.5 bg-black/75 flex items-center justify-between opacity-0 group-hover:opacity-100 transition">
                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={() => setImages((prev) => moveItem(prev, idx, -1))}
                          disabled={idx === 0}
                          className="p-1 rounded bg-white/10 text-white disabled:opacity-30"
                        >
                          <ArrowUp className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setImages((prev) => moveItem(prev, idx, 1))}
                          disabled={idx === images.length - 1}
                          className="p-1 rounded bg-white/10 text-white disabled:opacity-30"
                        >
                          <ArrowDown className="w-3 h-3" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => setImages((prev) => prev.filter((_, i) => i !== idx))}
                        className="p-1 rounded bg-red-500/80 text-white"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Side Column */}
        <div className="space-y-6">
          {/* Publishing */}
          <div className="rounded-2xl bg-[#15151a] border border-white/10 p-5 space-y-4">
            <h2 className="text-sm font-bold text-white">Publishing</h2>
            <label className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#0b0b0e] border border-white/10 cursor-pointer">
              <div>
                <div className="text-sm font-semibold text-white">Published</div>
                <div className="text-xs text-[#a5a5ae]">Visible on /work and /{slug || "slug"}</div>
              </div>
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
                className="h-4 w-4 accent-[#ff8a3d]"
              />
            </label>
            <label className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#0b0b0e] border border-white/10 cursor-pointer">
              <div>
                <div className="text-sm font-semibold text-white">Featured on Home</div>
                <div className="text-xs text-[#a5a5ae]">Shown in “Selected work” grid</div>
              </div>
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="h-4 w-4 accent-[#ff8a3d]"
              />
            </label>
          </div>

          {/* Accent Color */}
          <div className="rounded-2xl bg-[#15151a] border border-white/10 p-5 space-y-3">
            <h2 className="text-sm font-bold text-white">Accent Color</h2>
            <div className="flex items-center gap-2.5">
              <input
                type="color"
                value={/^#[0-9a-fA-F]{6}$/.test(color) ? color : "#ff8a3d"}
                onChange={(e) => setColor(e.target.value)}
                className="h-10 w-12 rounded-lg bg-transparent border border-white/10 cursor-pointer"
              />
              <input
                value={color}
                onChange={(e) => setColor(e.target.value)}
                placeholder="#ff8a3d"
                className="flex-1 px-3 py-2 rounded-xl bg-[#0b0b0e] border border-white/10 text-sm text-white font-mono focus:outline-none focus:border-[#ff8a3d]"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {COLOR_SWATCHES.map((swatch) => (
                <button
                  key={swatch}
                  type="button"
                  onClick={() => setColor(swatch)}
                  className={`w-6 h-6 rounded-full border-2 transition ${
                    color.toLowerCase() === swatch ? "border-white scale-110" : "border-transparent"
                  }`}
                  style={{ backgroundColor: swatch }}
                  aria-label={`Set accent ${swatch}`}
                />
              ))}
            </div>
          </div>

          {/* Cover Image */}
          <div className="rounded-2xl bg-[#15151a] border border-white/10 p-5 space-y-3">
            <h2 className="text-sm font-bold text-white">Cover Image</h2>
            <div
              className="rounded-xl p-4 border border-white/10 aspect-[25/18] grid place-items-center overflow-hidden"
              style={{
                background: `radial-gradient(circle at 70% 0, rgba(255,255,255,0.28), transparent 60%), ${color}`,
              }}
            >
              {cover && (
                <img
                  src={cover}
                  alt="Cover preview"
                  className="max-h-full rounded-lg shadow-xl object-contain"
                />
              )}
            </div>
            <input
              value={cover}
              onChange={(e) => setCover(e.target.value)}
              placeholder="/images/..."
              className="w-full px-3 py-2 rounded-xl bg-[#0b0b0e] border border-white/10 text-xs text-white focus:outline-none focus:border-[#ff8a3d]"
            />
            <button
              type="button"
              onClick={() => setMediaMode("cover")}
              className="w-full inline-flex items-center justify-center gap-2 py-2 rounded-xl bg-white/[0.08] border border-white/10 text-xs font-semibold hover:bg-white/15"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              Browse / Upload Cover
            </button>
          </div>

          {/* Live Card Preview */}
          <div className="rounded-2xl bg-[#15151a] border border-white/10 p-5 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#a5a5ae]">
              Live Card Preview
            </h2>
            <div className="rounded-2xl overflow-hidden bg-[#0b0b0e] border border-white/10">
              <div
                className="p-4 aspect-[25/18] grid place-items-center"
                style={{
                  background: `radial-gradient(circle at 70% 0, rgba(255,255,255,0.25), transparent 60%), ${color}`,
                }}
              >
                {cover && (
                  <img
                    src={cover}
                    alt=""
                    className="max-h-full rounded-lg shadow-lg object-contain"
                  />
                )}
              </div>
              <div className="p-4 space-y-1">
                <div className="text-xs font-bold text-[#ff8a3d]">{type || "Category"}</div>
                <div className="text-base font-bold text-white">{name || "Project Name"}</div>
                <p className="text-xs text-[#a5a5ae] line-clamp-2">
                  {tagline || "Short project tagline appears here."}
                </p>
                <div className="text-xs font-bold text-[#ff8a3d] pt-1">View case study</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <MediaPickerModal
        open={mediaMode !== null}
        onClose={() => setMediaMode(null)}
        title={mediaMode === "cover" ? "Choose cover image" : "Add gallery image"}
        onSelect={(url) => {
          if (mediaMode === "cover") {
            setCover(url);
          } else if (mediaMode === "gallery") {
            setImages((prev) => [...prev, url]);
          }
        }}
      />
    </form>
  );
}
