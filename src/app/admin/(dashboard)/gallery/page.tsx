"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Eye, EyeOff, Loader2, Pencil, X, Check, ArrowLeft, ArrowRight } from "lucide-react";
import type { GalleryItem } from "@/lib/types";
import { MediaPickerModal } from "@/components/admin/MediaPickerModal";

export default function AdminGalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [pickerOpen, setPickerOpen] = useState(false);
  const [editing, setEditing] = useState<GalleryItem | null>(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/gallery");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load gallery");
      setItems(data.items || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load gallery");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const addFromPicker = async (url: string) => {
    setError("");
    try {
      const res = await fetch("/api/admin/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          src: url,
          alt: "Portfolio artwork",
          caption: "",
          category: "Branding",
          projectSlug: "",
          published: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not add item");
      setItems((prev) => [...prev, data.item]);
      setEditing(data.item);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not add item");
    }
  };

  const togglePublish = async (item: GalleryItem) => {
    try {
      const res = await fetch(`/api/admin/gallery/${item.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published: !item.published }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Update failed");
      setItems((prev) => prev.map((g) => (g.id === item.id ? data.item : g)));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed");
    }
  };

  const saveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setError("");
    try {
      const res = await fetch(`/api/admin/gallery/${editing.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          src: editing.src,
          alt: editing.alt,
          caption: editing.caption,
          category: editing.category,
          projectSlug: editing.projectSlug,
          published: editing.published,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");
      setItems((prev) => prev.map((g) => (g.id === editing.id ? data.item : g)));
      setEditing(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const removeItem = async (id: string) => {
    if (!window.confirm("Remove this item from the gallery?")) return;
    try {
      const res = await fetch(`/api/admin/gallery/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      setItems((prev) => prev.filter((g) => g.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete item");
    }
  };

  const moveItem = async (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[idx], next[target]] = [next[target], next[idx]];
    setItems(next);
    try {
      const res = await fetch("/api/admin/gallery/reorder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderedIds: next.map((g) => g.id) }),
      });
      if (!res.ok) throw new Error("Reorder failed");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not reorder");
      load();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Gallery</h1>
          <p className="text-sm text-[#a5a5ae] mt-1">
            Manage the masonry branding and packaging showcase at /gallery.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPickerOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#ff8a3d] text-[#140600] font-semibold text-sm hover:brightness-110 transition"
        >
          <Plus className="w-4 h-4" />
          Add Gallery Piece
        </button>
      </div>

      {error && (
        <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-300">
          {error}
        </div>
      )}

      {loading ? (
        <div className="py-16 flex items-center justify-center gap-2 text-sm text-[#a5a5ae]">
          <Loader2 className="w-4 h-4 animate-spin" /> Loading gallery...
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className="rounded-2xl bg-[#15151a] border border-white/10 overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[4/3] bg-[#0b0b0e] p-2 grid place-items-center">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg"
                  loading="lazy"
                />
                {!item.published && (
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/75 text-[11px] text-zinc-300 font-semibold">
                    Hidden
                  </span>
                )}
              </div>
              <div className="p-3.5 flex-1 flex flex-col gap-2">
                <div>
                  <div className="text-xs font-semibold text-[#ff8a3d]">
                    {item.category || "Gallery"}
                  </div>
                  <div className="text-sm font-bold text-white truncate">{item.alt}</div>
                  {item.caption && (
                    <p className="text-xs text-[#a5a5ae] line-clamp-2 mt-0.5">
                      {item.caption}
                    </p>
                  )}
                </div>
                <div className="mt-auto pt-2 flex items-center justify-between gap-1.5">
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => moveItem(idx, -1)}
                      disabled={idx === 0}
                      title="Move earlier"
                      className="p-2 rounded-lg border border-white/10 text-[#a5a5ae] hover:text-white hover:bg-white/10 disabled:opacity-30"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveItem(idx, 1)}
                      disabled={idx === items.length - 1}
                      title="Move later"
                      className="p-2 rounded-lg border border-white/10 text-[#a5a5ae] hover:text-white hover:bg-white/10 disabled:opacity-30"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => togglePublish(item)}
                    title={item.published ? "Hide from site" : "Show on site"}
                    className="p-2 rounded-lg border border-white/10 text-[#a5a5ae] hover:text-white hover:bg-white/10"
                  >
                    {item.published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(item)}
                    title="Edit metadata"
                    className="p-2 rounded-lg border border-white/10 text-[#a5a5ae] hover:text-white hover:bg-white/10"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    title="Remove item"
                    className="p-2 rounded-lg border border-red-500/20 text-red-400 hover:bg-red-500/10"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Modal */}
      {editing && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={saveEdit}
            className="bg-[#15151a] border border-white/10 rounded-2xl max-w-lg w-full p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Edit Gallery Item</h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-1.5 rounded-lg text-[#a5a5ae] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="h-44 rounded-xl overflow-hidden bg-[#0b0b0e] border border-white/10">
              <img src={editing.src} alt={editing.alt} className="w-full h-full object-contain" />
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1">Alt text *</label>
                <input
                  value={editing.alt}
                  onChange={(e) => setEditing({ ...editing, alt: e.target.value })}
                  required
                  className="w-full px-3 py-2 rounded-xl bg-[#0b0b0e] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff8a3d]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#a5a5ae] mb-1">Caption</label>
                <input
                  value={editing.caption}
                  onChange={(e) => setEditing({ ...editing, caption: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#0b0b0e] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff8a3d]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#a5a5ae] mb-1">Category</label>
                  <input
                    value={editing.category}
                    onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#0b0b0e] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff8a3d]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#a5a5ae] mb-1">Project Slug</label>
                  <input
                    value={editing.projectSlug}
                    onChange={(e) => setEditing({ ...editing, projectSlug: e.target.value })}
                    placeholder="sarvasva-naturals"
                    className="w-full px-3 py-2 rounded-xl bg-[#0b0b0e] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff8a3d]"
                  />
                </div>
              </div>
              <label className="flex items-center gap-2 text-sm text-white cursor-pointer">
                <input
                  type="checkbox"
                  checked={editing.published}
                  onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                  className="h-4 w-4 accent-[#ff8a3d]"
                />
                Visible on public /gallery page
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 rounded-xl text-sm border border-white/10 text-[#a5a5ae] hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold bg-[#ff8a3d] text-[#140600] hover:brightness-110 disabled:opacity-50"
              >
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                Save
              </button>
            </div>
          </form>
        </div>
      )}

      <MediaPickerModal
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        title="Add image to Gallery"
        onSelect={addFromPicker}
      />
    </div>
  );
}
