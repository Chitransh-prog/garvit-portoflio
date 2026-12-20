"use client";

import { useEffect, useState } from "react";
import { Upload, X, Check, Loader2 } from "lucide-react";

interface MediaAsset {
  filename: string;
  url: string;
  source: "builtin" | "uploaded";
  size: number;
  updatedAt: string;
}

export function MediaPickerModal({
  open,
  onClose,
  onSelect,
  title = "Choose or upload image",
}: {
  open: boolean;
  onClose: () => void;
  onSelect: (url: string) => void;
  title?: string;
}) {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [selectedUrl, setSelectedUrl] = useState("");

  const loadAssets = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/media");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load media");
      setAssets(data.assets || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load media");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) {
      loadAssets();
      setSelectedUrl("");
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const handleUpload = async (file: File) => {
    setUploading(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/media", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      await loadAssets();
      setSelectedUrl(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="bg-[#15151a] border border-white/10 rounded-2xl w-full max-w-4xl max-h-[85vh] flex flex-col overflow-hidden">
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-4">
          <h3 className="text-base font-bold text-white">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#a5a5ae] hover:text-white hover:bg-white/10"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 flex-1 overflow-y-auto space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#ff8a3d] text-[#140600] font-semibold text-sm cursor-pointer hover:brightness-110 transition">
              {uploading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Upload className="w-4 h-4" />
              )}
              {uploading ? "Uploading..." : "Upload new image"}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                className="hidden"
                disabled={uploading}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleUpload(file);
                  e.target.value = "";
                }}
              />
            </label>
            <span className="text-xs text-[#a5a5ae]">
              JPG, PNG, WEBP, GIF, AVIF · Max 10MB
            </span>
          </div>

          {error && (
            <div className="px-3.5 py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-300">
              {error}
            </div>
          )}

          {loading ? (
            <div className="py-16 flex items-center justify-center text-[#a5a5ae] gap-2 text-sm">
              <Loader2 className="w-4 h-4 animate-spin" /> Loading media library...
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
              {assets.map((asset) => {
                const isSelected = selectedUrl === asset.url;
                return (
                  <button
                    key={asset.url}
                    type="button"
                    onClick={() => setSelectedUrl(asset.url)}
                    onDoubleClick={() => {
                      onSelect(asset.url);
                      onClose();
                    }}
                    className={`group relative aspect-square rounded-xl overflow-hidden border transition bg-[#0b0b0e] ${
                      isSelected
                        ? "border-[#ff8a3d] ring-2 ring-[#ff8a3d]/40"
                        : "border-white/10 hover:border-white/30"
                    }`}
                  >
                    <img
                      src={asset.url}
                      alt={asset.filename}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    {isSelected && (
                      <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#ff8a3d] text-[#140600] grid place-items-center">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    )}
                    <span className="absolute inset-x-0 bottom-0 px-2 py-1 bg-black/75 text-[10px] text-white/90 truncate text-left">
                      {asset.filename}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="px-5 py-3.5 border-t border-white/10 flex items-center justify-between gap-3">
          <div className="text-xs text-[#a5a5ae] truncate">
            {selectedUrl || "Select an image to use it"}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm border border-white/10 text-[#a5a5ae] hover:text-white hover:bg-white/5"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!selectedUrl}
              onClick={() => {
                if (selectedUrl) {
                  onSelect(selectedUrl);
                  onClose();
                }
              }}
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#ff8a3d] text-[#140600] disabled:opacity-40 hover:brightness-110 transition"
            >
              Use Selected
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
