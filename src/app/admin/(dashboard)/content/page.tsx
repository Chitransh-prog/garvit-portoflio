"use client";

import { useEffect, useState } from "react";
import { Save, Plus, Trash2, Loader2, X, Image as ImageIcon } from "lucide-react";
import type {
  EducationItem,
  ExperienceItem,
  ProcessStep,
  SimpleCardItem,
  SiteSettings,
  Testimonial,
} from "@/lib/types";
import { MediaPickerModal } from "@/components/admin/MediaPickerModal";

type TabKey = "hero" | "about" | "experience" | "education" | "skills" | "testimonials";

interface ContentPayload {
  settings: SiteSettings;
  testimonials: Testimonial[];
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: string[];
  processSteps: ProcessStep[];
  services: SimpleCardItem[];
  tools: SimpleCardItem[];
}

export default function AdminContentPage() {
  const [tab, setTab] = useState<TabKey>("hero");
  const [data, setData] = useState<ContentPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [savedMsg, setSavedMsg] = useState("");
  const [newSkill, setNewSkill] = useState("");
  const [newRole, setNewRole] = useState("");
  const [newMarquee, setNewMarquee] = useState("");
  const [pickerTarget, setPickerTarget] = useState<null | "avatar" | number>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/admin/content");
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Failed to load content");
        setData(json);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Load error");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const saveAll = async () => {
    if (!data) return;
    setSaving(true);
    setError("");
    setSavedMsg("");
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Save failed");
      setData(json);
      setSavedMsg("All content saved and published live.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !data) {
    return (
      <div className="py-20 flex items-center justify-center gap-2 text-sm text-[#a5a5ae]">
        {error ? (
          <span className="text-red-300">{error}</span>
        ) : (
          <>
            <Loader2 className="w-4 h-4 animate-spin" /> Loading content editor...
          </>
        )}
      </div>
    );
  }

  const updateSettings = (patch: Partial<SiteSettings>) => {
    setData({ ...data, settings: { ...data.settings, ...patch } });
  };

  const tabs: { key: TabKey; label: string }[] = [
    { key: "hero", label: "Hero & Featured Brand" },
    { key: "about", label: "About & Process" },
    { key: "experience", label: "Experience" },
    { key: "education", label: "Education" },
    { key: "skills", label: "Skills, Services & Tools" },
    { key: "testimonials", label: "Testimonials" },
  ];

  const inputCls =
    "w-full px-3.5 py-2.5 rounded-xl bg-[#0b0b0e] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff8a3d]";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Content & Bio</h1>
          <p className="text-sm text-[#a5a5ae] mt-1">
            Edit homepage copy, featured brand banner, bio, timeline, skills, and testimonials.
          </p>
        </div>
        <button
          type="button"
          onClick={saveAll}
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#ff8a3d] text-[#140600] font-bold text-sm hover:brightness-110 transition disabled:opacity-60"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 bg-[#15151a] border border-white/10 p-1.5 rounded-2xl">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
              tab === t.key
                ? "bg-[#ff8a3d] text-[#140600]"
                : "text-[#a5a5ae] hover:text-white hover:bg-white/5"
            }`}
          >
            {t.label}
          </button>
        ))}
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

      {/* TAB: HERO & FEATURED BRAND */}
      {tab === "hero" && (
        <div className="space-y-6">
          <div className="rounded-2xl bg-[#15151a] border border-white/10 p-6 space-y-4">
            <h2 className="text-sm font-bold text-white">Hero Section</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Greeting</label>
                <input
                  value={data.settings.heroGreeting}
                  onChange={(e) => updateSettings({ heroGreeting: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Headline Line 1</label>
                <input
                  value={data.settings.heroLine1}
                  onChange={(e) => updateSettings({ heroLine1: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Headline Line 2</label>
                <input
                  value={data.settings.heroLine2}
                  onChange={(e) => updateSettings({ heroLine2: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Italic Accent Word</label>
                <input
                  value={data.settings.heroAccentWord || ""}
                  onChange={(e) => updateSettings({ heroAccentWord: e.target.value })}
                  placeholder="twist."
                  className={inputCls}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Availability Status Text</label>
                <input
                  value={data.settings.availabilityText || ""}
                  onChange={(e) => updateSettings({ availabilityText: e.target.value })}
                  placeholder="Available now"
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Showcase Pink Sticker Label</label>
                <input
                  value={data.settings.stickerLabel || ""}
                  onChange={(e) => updateSettings({ stickerLabel: e.target.value })}
                  placeholder="Latest projects"
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Subtitle</label>
              <input
                value={data.settings.heroSubtitle}
                onChange={(e) => updateSettings({ heroSubtitle: e.target.value })}
                className={inputCls}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Primary Button</label>
                <input
                  value={data.settings.heroPrimaryCta}
                  onChange={(e) => updateSettings({ heroPrimaryCta: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Secondary Button</label>
                <input
                  value={data.settings.heroSecondaryCta}
                  onChange={(e) => updateSettings({ heroSecondaryCta: e.target.value })}
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Portrait / Avatar Image</label>
              <div className="flex items-center gap-3">
                <img
                  src={data.settings.avatar}
                  alt="Avatar preview"
                  className="w-14 h-14 rounded-full object-cover object-top border-2 border-[#ff8a3d]"
                />
                <input
                  value={data.settings.avatar}
                  onChange={(e) => updateSettings({ avatar: e.target.value })}
                  className={inputCls}
                />
                <button
                  type="button"
                  onClick={() => setPickerTarget("avatar")}
                  className="px-3.5 py-2.5 rounded-xl bg-white/[0.08] border border-white/10 text-xs font-semibold shrink-0 hover:bg-white/15 inline-flex items-center gap-1.5"
                >
                  <ImageIcon className="w-4 h-4" /> Browse
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Typewriter Roles</label>
              <div className="flex gap-2 mb-2">
                <input
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && newRole.trim()) {
                      e.preventDefault();
                      updateSettings({ heroRoles: [...data.settings.heroRoles, newRole.trim()] });
                      setNewRole("");
                    }
                  }}
                  placeholder="Add role (e.g. Brand Designer)"
                  className={inputCls}
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newRole.trim()) return;
                    updateSettings({ heroRoles: [...data.settings.heroRoles, newRole.trim()] });
                    setNewRole("");
                  }}
                  className="px-4 py-2 rounded-xl bg-white/[0.08] text-xs font-semibold hover:bg-white/15"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {data.settings.heroRoles.map((r, i) => (
                  <span
                    key={`${r}-${i}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ff8a3d]/15 border border-[#ff8a3d]/30 text-xs text-[#ff8a3d]"
                  >
                    {r}
                    <button
                      type="button"
                      onClick={() =>
                        updateSettings({
                          heroRoles: data.settings.heroRoles.filter((_, idx) => idx !== i),
                        })
                      }
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Marquee Items</label>
              <div className="flex gap-2 mb-2">
                <input
                  value={newMarquee}
                  onChange={(e) => setNewMarquee(e.target.value)}
                  placeholder="Add marquee keyword"
                  className={inputCls}
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newMarquee.trim()) return;
                    updateSettings({ marqueeItems: [...data.settings.marqueeItems, newMarquee.trim()] });
                    setNewMarquee("");
                  }}
                  className="px-4 py-2 rounded-xl bg-white/[0.08] text-xs font-semibold hover:bg-white/15"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {data.settings.marqueeItems.map((m, i) => (
                  <span
                    key={`${m}-${i}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.08] text-xs"
                  >
                    {m}
                    <button
                      type="button"
                      onClick={() =>
                        updateSettings({
                          marqueeItems: data.settings.marqueeItems.filter((_, idx) => idx !== i),
                        })
                      }
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#15151a] border border-white/10 p-6 space-y-4">
            <h2 className="text-sm font-bold text-white">Homepage Section Headings</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Process Line 1</label>
                <input
                  value={data.settings.processHeadingLine1 || ""}
                  onChange={(e) => updateSettings({ processHeadingLine1: e.target.value })}
                  placeholder="We didn’t reinvent the"
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Process Line 2</label>
                <input
                  value={data.settings.processHeadingLine2 || ""}
                  onChange={(e) => updateSettings({ processHeadingLine2: e.target.value })}
                  placeholder="wheel."
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Process Italic Accent</label>
                <input
                  value={data.settings.processAccent || ""}
                  onChange={(e) => updateSettings({ processAccent: e.target.value })}
                  placeholder="Just design."
                  className={inputCls}
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Process Subtitle</label>
              <input
                value={data.settings.processSubtitle || ""}
                onChange={(e) => updateSettings({ processSubtitle: e.target.value })}
                className={inputCls}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Selected Work Eyebrow</label>
                <input
                  value={data.settings.selectedWorkEyebrow || ""}
                  onChange={(e) => updateSettings({ selectedWorkEyebrow: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Selected Work Title</label>
                <input
                  value={data.settings.selectedWorkHeading || ""}
                  onChange={(e) => updateSettings({ selectedWorkHeading: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Selected Work Accent</label>
                <input
                  value={data.settings.selectedWorkAccent || ""}
                  onChange={(e) => updateSettings({ selectedWorkAccent: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Testimonials Eyebrow</label>
                <input
                  value={data.settings.testimonialsEyebrow || ""}
                  onChange={(e) => updateSettings({ testimonialsEyebrow: e.target.value })}
                  className={inputCls}
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#15151a] border border-white/10 p-6 space-y-4">
            <h2 className="text-sm font-bold text-white">Featured Brand Banner (Home)</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Eyebrow</label>
                <input
                  value={data.settings.featuredBrandEyebrow}
                  onChange={(e) => updateSettings({ featuredBrandEyebrow: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Title</label>
                <input
                  value={data.settings.featuredBrandTitle}
                  onChange={(e) => updateSettings({ featuredBrandTitle: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Accent Word</label>
                <input
                  value={data.settings.featuredBrandAccent}
                  onChange={(e) => updateSettings({ featuredBrandAccent: e.target.value })}
                  className={inputCls}
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Description</label>
              <textarea
                rows={2}
                value={data.settings.featuredBrandDescription}
                onChange={(e) => updateSettings({ featuredBrandDescription: e.target.value })}
                className={inputCls}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Linked Project Slug</label>
                <input
                  value={data.settings.featuredBrandSlug}
                  onChange={(e) => updateSettings({ featuredBrandSlug: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Button Text</label>
                <input
                  value={data.settings.featuredBrandCta}
                  onChange={(e) => updateSettings({ featuredBrandCta: e.target.value })}
                  className={inputCls}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {data.settings.featuredBrandImages.map((img, i) => (
                <div key={i} className="space-y-2 p-3 rounded-xl bg-[#0b0b0e] border border-white/10">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  <input
                    value={img.alt}
                    onChange={(e) => {
                      const next = [...data.settings.featuredBrandImages];
                      next[i] = { ...next[i], alt: e.target.value };
                      updateSettings({ featuredBrandImages: next });
                    }}
                    placeholder="Alt text"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#15151a] border border-white/10 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={() => setPickerTarget(i)}
                    className="w-full py-1.5 rounded-lg bg-white/[0.08] text-xs font-semibold hover:bg-white/15"
                  >
                    Change Image
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB: ABOUT & PROCESS */}
      {tab === "about" && (
        <div className="space-y-6">
          <div className="rounded-2xl bg-[#15151a] border border-white/10 p-6 space-y-4">
            <h2 className="text-sm font-bold text-white">About Hero & Personal Bio</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Headline</label>
                <input
                  value={data.settings.aboutHeadline}
                  onChange={(e) => updateSettings({ aboutHeadline: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Accent Word</label>
                <input
                  value={data.settings.aboutAccent}
                  onChange={(e) => updateSettings({ aboutAccent: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Location</label>
                <input
                  value={data.settings.aboutLocation}
                  onChange={(e) => updateSettings({ aboutLocation: e.target.value })}
                  className={inputCls}
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Subtitle</label>
              <input
                value={data.settings.aboutSubtitle}
                onChange={(e) => updateSettings({ aboutSubtitle: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">About Intro</label>
              <textarea
                rows={3}
                value={data.settings.aboutDescription}
                onChange={(e) => updateSettings({ aboutDescription: e.target.value })}
                className={inputCls}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Bio Heading</label>
                <input
                  value={data.settings.personalBioHeading}
                  onChange={(e) => updateSettings({ personalBioHeading: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Bio Accent</label>
                <input
                  value={data.settings.personalBioAccent}
                  onChange={(e) => updateSettings({ personalBioAccent: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Gyro Monogram</label>
                <input
                  value={data.settings.personalBioMonogram}
                  onChange={(e) => updateSettings({ personalBioMonogram: e.target.value })}
                  className={inputCls}
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Personal Bio Text</label>
              <textarea
                rows={3}
                value={data.settings.personalBioText}
                onChange={(e) => updateSettings({ personalBioText: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>

          <div className="rounded-2xl bg-[#15151a] border border-white/10 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-white">How I Work Steps</h2>
              <button
                type="button"
                onClick={() =>
                  setData({
                    ...data,
                    processSteps: [
                      ...data.processSteps,
                      { id: "", icon: "✨", title: "", description: "", order: data.processSteps.length },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/[0.08] text-xs font-semibold hover:bg-white/15"
              >
                <Plus className="w-3.5 h-3.5" /> Add Step
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.processSteps.map((step, i) => (
                <div key={i} className="p-4 rounded-xl bg-[#0b0b0e] border border-white/10 space-y-2.5">
                  <div className="flex gap-2">
                    <input
                      value={step.icon}
                      onChange={(e) => {
                        const next = [...data.processSteps];
                        next[i] = { ...next[i], icon: e.target.value };
                        setData({ ...data, processSteps: next });
                      }}
                      className="w-16 px-2 py-2 rounded-lg bg-[#15151a] border border-white/10 text-center text-lg"
                    />
                    <input
                      value={step.title}
                      onChange={(e) => {
                        const next = [...data.processSteps];
                        next[i] = { ...next[i], title: e.target.value };
                        setData({ ...data, processSteps: next });
                      }}
                      placeholder="Step title"
                      className="flex-1 px-3 py-2 rounded-lg bg-[#15151a] border border-white/10 text-sm text-white"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setData({
                          ...data,
                          processSteps: data.processSteps.filter((_, idx) => idx !== i),
                        })
                      }
                      className="p-2 rounded-lg text-red-400 hover:bg-red-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={step.description}
                    onChange={(e) => {
                      const next = [...data.processSteps];
                      next[i] = { ...next[i], description: e.target.value };
                      setData({ ...data, processSteps: next });
                    }}
                    placeholder="Description"
                    className="w-full px-3 py-2 rounded-lg bg-[#15151a] border border-white/10 text-xs text-white"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB: EXPERIENCE */}
      {tab === "experience" && (
        <div className="rounded-2xl bg-[#15151a] border border-white/10 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white">Experience Timeline</h2>
            <button
              type="button"
              onClick={() =>
                setData({
                  ...data,
                  experience: [
                    { id: "", period: "", role: "", company: "", description: "", order: 0 },
                    ...data.experience,
                  ],
                })
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#ff8a3d] text-[#140600] text-xs font-bold"
            >
              <Plus className="w-3.5 h-3.5" /> Add Role
            </button>
          </div>
          <div className="space-y-4">
            {data.experience.map((item, i) => (
              <div key={i} className="p-4 rounded-xl bg-[#0b0b0e] border border-white/10 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    value={item.period}
                    onChange={(e) => {
                      const next = [...data.experience];
                      next[i] = { ...next[i], period: e.target.value };
                      setData({ ...data, experience: next });
                    }}
                    placeholder="e.g. Oct 2024 to present"
                    className={inputCls}
                  />
                  <input
                    value={item.role}
                    onChange={(e) => {
                      const next = [...data.experience];
                      next[i] = { ...next[i], role: e.target.value };
                      setData({ ...data, experience: next });
                    }}
                    placeholder="Role / Title"
                    className={inputCls}
                  />
                  <div className="flex gap-2">
                    <input
                      value={item.company}
                      onChange={(e) => {
                        const next = [...data.experience];
                        next[i] = { ...next[i], company: e.target.value };
                        setData({ ...data, experience: next });
                      }}
                      placeholder="Company"
                      className={inputCls}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setData({
                          ...data,
                          experience: data.experience.filter((_, idx) => idx !== i),
                        })
                      }
                      className="p-2.5 rounded-xl border border-red-500/20 text-red-400 hover:bg-red-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <textarea
                  rows={2}
                  value={item.description}
                  onChange={(e) => {
                    const next = [...data.experience];
                    next[i] = { ...next[i], description: e.target.value };
                    setData({ ...data, experience: next });
                  }}
                  placeholder="Summary of responsibilities"
                  className={inputCls}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: EDUCATION */}
      {tab === "education" && (
        <div className="rounded-2xl bg-[#15151a] border border-white/10 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white">Education Timeline</h2>
            <button
              type="button"
              onClick={() =>
                setData({
                  ...data,
                  education: [
                    { id: "", period: "", degree: "", institution: "", order: 0 },
                    ...data.education,
                  ],
                })
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#ff8a3d] text-[#140600] text-xs font-bold"
            >
              <Plus className="w-3.5 h-3.5" /> Add Education
            </button>
          </div>
          <div className="space-y-3">
            {data.education.map((item, i) => (
              <div
                key={i}
                className="p-4 rounded-xl bg-[#0b0b0e] border border-white/10 space-y-3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <input
                    value={item.period}
                    onChange={(e) => {
                      const next = [...data.education];
                      next[i] = { ...next[i], period: e.target.value };
                      setData({ ...data, education: next });
                    }}
                    placeholder="2023 to 2026"
                    className={inputCls}
                  />
                  <input
                    value={item.degree}
                    onChange={(e) => {
                      const next = [...data.education];
                      next[i] = { ...next[i], degree: e.target.value };
                      setData({ ...data, education: next });
                    }}
                    placeholder="Degree / Diploma"
                    className={inputCls}
                  />
                  <input
                    value={item.institution}
                    onChange={(e) => {
                      const next = [...data.education];
                      next[i] = { ...next[i], institution: e.target.value };
                      setData({ ...data, education: next });
                    }}
                    placeholder="Institution"
                    className={inputCls}
                  />
                  <div className="flex justify-end items-center">
                    <button
                      type="button"
                      onClick={() =>
                        setData({
                          ...data,
                          education: data.education.filter((_, idx) => idx !== i),
                        })
                      }
                      className="p-2.5 rounded-xl border border-red-500/20 text-red-400 hover:bg-red-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <textarea
                  rows={2}
                  value={item.description || ""}
                  onChange={(e) => {
                    const next = [...data.education];
                    next[i] = { ...next[i], description: e.target.value };
                    setData({ ...data, education: next });
                  }}
                  placeholder="Optional description"
                  className={inputCls}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: SKILLS, SERVICES & TOOLS */}
      {tab === "skills" && (
        <div className="space-y-6">
          <div className="rounded-2xl bg-[#15151a] border border-white/10 p-6 space-y-4">
            <h2 className="text-sm font-bold text-white">Skills Chips</h2>
            <div className="flex gap-2">
              <input
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && newSkill.trim()) {
                    e.preventDefault();
                    setData({ ...data, skills: [...data.skills, newSkill.trim()] });
                    setNewSkill("");
                  }
                }}
                placeholder="Add skill..."
                className={inputCls}
              />
              <button
                type="button"
                onClick={() => {
                  if (!newSkill.trim()) return;
                  setData({ ...data, skills: [...data.skills, newSkill.trim()] });
                  setNewSkill("");
                }}
                className="px-4 py-2 rounded-xl bg-[#ff8a3d] text-[#140600] text-xs font-bold"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill, i) => (
                <span
                  key={`${skill}-${i}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs font-medium"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() =>
                      setData({ ...data, skills: data.skills.filter((_, idx) => idx !== i) })
                    }
                    className="text-[#a5a5ae] hover:text-red-400"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-[#15151a] border border-white/10 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-white">What I Offer</h2>
                <button
                  type="button"
                  onClick={() =>
                    setData({
                      ...data,
                      services: [
                        ...data.services,
                        { id: "", title: "", description: "", order: data.services.length },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/[0.08] text-xs font-semibold"
                >
                  <Plus className="w-3.5 h-3.5" /> Add
                </button>
              </div>
              {data.services.map((srv, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-[#0b0b0e] border border-white/10 space-y-2">
                  <div className="flex gap-2">
                    <input
                      value={srv.title}
                      onChange={(e) => {
                        const next = [...data.services];
                        next[i] = { ...next[i], title: e.target.value };
                        setData({ ...data, services: next });
                      }}
                      placeholder="Service title"
                      className={inputCls}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setData({
                          ...data,
                          services: data.services.filter((_, idx) => idx !== i),
                        })
                      }
                      className="p-2.5 rounded-xl text-red-400 hover:bg-red-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <input
                    value={srv.description}
                    onChange={(e) => {
                      const next = [...data.services];
                      next[i] = { ...next[i], description: e.target.value };
                      setData({ ...data, services: next });
                    }}
                    placeholder="Service description"
                    className={inputCls}
                  />
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-[#15151a] border border-white/10 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-white">Tools I Use</h2>
                <button
                  type="button"
                  onClick={() =>
                    setData({
                      ...data,
                      tools: [
                        ...data.tools,
                        { id: "", title: "", description: "", order: data.tools.length },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/[0.08] text-xs font-semibold"
                >
                  <Plus className="w-3.5 h-3.5" /> Add
                </button>
              </div>
              {data.tools.map((tool, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-[#0b0b0e] border border-white/10 space-y-2">
                  <div className="flex gap-2">
                    <input
                      value={tool.title}
                      onChange={(e) => {
                        const next = [...data.tools];
                        next[i] = { ...next[i], title: e.target.value };
                        setData({ ...data, tools: next });
                      }}
                      placeholder="Tool name"
                      className={inputCls}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setData({
                          ...data,
                          tools: data.tools.filter((_, idx) => idx !== i),
                        })
                      }
                      className="p-2.5 rounded-xl text-red-400 hover:bg-red-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <input
                    value={tool.description}
                    onChange={(e) => {
                      const next = [...data.tools];
                      next[i] = { ...next[i], description: e.target.value };
                      setData({ ...data, tools: next });
                    }}
                    placeholder="Short description"
                    className={inputCls}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB: TESTIMONIALS */}
      {tab === "testimonials" && (
        <div className="rounded-2xl bg-[#15151a] border border-white/10 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white">Client Testimonials</h2>
            <button
              type="button"
              onClick={() =>
                setData({
                  ...data,
                  testimonials: [
                    ...data.testimonials,
                    { id: "", quote: "", author: "", role: "", tag: "", published: true, order: data.testimonials.length },
                  ],
                })
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#ff8a3d] text-[#140600] text-xs font-bold"
            >
              <Plus className="w-3.5 h-3.5" /> Add Testimonial
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.testimonials.map((t, i) => (
              <div key={i} className="p-4 rounded-xl bg-[#0b0b0e] border border-white/10 space-y-3">
                <textarea
                  rows={3}
                  value={t.quote}
                  onChange={(e) => {
                    const next = [...data.testimonials];
                    next[i] = { ...next[i], quote: e.target.value };
                    setData({ ...data, testimonials: next });
                  }}
                  placeholder="Quote text..."
                  className={inputCls}
                />
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    value={t.author}
                    onChange={(e) => {
                      const next = [...data.testimonials];
                      next[i] = { ...next[i], author: e.target.value };
                      setData({ ...data, testimonials: next });
                    }}
                    placeholder="Author name"
                    className={inputCls}
                  />
                  <input
                    value={t.role}
                    onChange={(e) => {
                      const next = [...data.testimonials];
                      next[i] = { ...next[i], role: e.target.value };
                      setData({ ...data, testimonials: next });
                    }}
                    placeholder="Role / company"
                    className={inputCls}
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <input
                    value={t.tag}
                    onChange={(e) => {
                      const next = [...data.testimonials];
                      next[i] = { ...next[i], tag: e.target.value };
                      setData({ ...data, testimonials: next });
                    }}
                    placeholder="Tag (optional)"
                    className="flex-1 px-3 py-1.5 rounded-lg bg-[#15151a] border border-white/10 text-xs text-white"
                  />
                  <label className="flex items-center gap-1.5 text-xs text-[#a5a5ae]">
                    <input
                      type="checkbox"
                      checked={t.published}
                      onChange={(e) => {
                        const next = [...data.testimonials];
                        next[i] = { ...next[i], published: e.target.checked };
                        setData({ ...data, testimonials: next });
                      }}
                      className="accent-[#ff8a3d]"
                    />
                    Visible
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setData({
                        ...data,
                        testimonials: data.testimonials.filter((_, idx) => idx !== i),
                      })
                    }
                    className="p-2 rounded-lg text-red-400 hover:bg-red-500/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <MediaPickerModal
        open={pickerTarget !== null}
        onClose={() => setPickerTarget(null)}
        onSelect={(url) => {
          if (pickerTarget === "avatar") {
            updateSettings({ avatar: url });
          } else if (typeof pickerTarget === "number") {
            const next = [...data.settings.featuredBrandImages];
            next[pickerTarget] = { ...next[pickerTarget], src: url };
            updateSettings({ featuredBrandImages: next });
          }
        }}
      />
    </div>
  );
}
