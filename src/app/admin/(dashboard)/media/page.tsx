"use client";

import { useEffect, useState } from "react";
import { Upload, Copy, Check, Trash2, Loader2 } from "lucide-react";

interface MediaAsset {
  filename: string;
  url: string;
  source: "builtin" | "uploaded";
  size: number;
  updatedAt: string;
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function AdminMediaPage() {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [copiedUrl, setCopiedUrl] = useState("");

  const load = async () => {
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
    load();
  }, []);

  const uploadFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setUploading(true);
    setError("");
    try {
      const fd = new FormData();
      Array.from(fileList).forEach((f) => fd.append("file", f));
      const res = await fetch("/api/admin/media", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const copy = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(url);
      setTimeout(() => setCopiedUrl(""), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const deleteFile = async (filename: string) => {
    if (!window.confirm(`Delete uploaded file "${filename}"?`)) return;
    setError("");
    try {
      const res = await fetch(`/api/admin/media?filename=${encodeURIComponent(filename)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Delete failed");
      setAssets((prev) => prev.filter((a) => !(a.source === "uploaded" && a.filename === filename)));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete file");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Media Library</h1>
          <p className="text-sm text-[#a5a5ae] mt-1">
            Upload images for projects, gallery, and banners. Built-in assets are preserved safely.
          </p>
        </div>
        <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#ff8a3d] text-[#140600] font-semibold text-sm cursor-pointer hover:brightness-110 transition">
          {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
          {uploading ? "Uploading..." : "Upload Images"}
          <input
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
            className="hidden"
            disabled={uploading}
            onChange={(e) => {
              uploadFiles(e.target.files);
              e.target.value = "";
            }}
          />
        </label>
      </div>

      {error && (
        <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-300">
          {error}
        </div>
      )}

      {loading ? (
        <div className="py-16 flex items-center justify-center gap-2 text-sm text-[#a5a5ae]">
          <Loader2 className="w-4 h-4 animate-spin" /> Loading assets...
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {assets.map((asset) => (
            <div
              key={asset.url}
              className="rounded-2xl bg-[#15151a] border border-white/10 overflow-hidden flex flex-col"
            >
              <div className="relative aspect-square bg-[#0b0b0e] p-2 grid place-items-center">
                <img
                  src={asset.url}
                  alt={asset.filename}
                  className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg"
                  loading="lazy"
                />
                <span
                  className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    asset.source === "uploaded"
                      ? "bg-[#ff8a3d] text-[#140600]"
                      : "bg-black/70 text-white/80"
                  }`}
                >
                  {asset.source === "uploaded" ? "Uploaded" : "Built-in"}
                </span>
              </div>
              <div className="p-3 space-y-2 flex-1 flex flex-col">
                <div>
                  <div className="text-xs font-semibold text-white truncate">{asset.filename}</div>
                  <div className="text-[11px] text-[#a5a5ae]">{formatBytes(asset.size)}</div>
                </div>
                <div className="mt-auto flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => copy(asset.url)}
                    className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 rounded-lg bg-white/[0.06] border border-white/10 text-[11px] font-semibold hover:bg-white/15"
                  >
                    {copiedUrl === asset.url ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" /> Copy URL
                      </>
                    )}
                  </button>
                  {asset.source === "uploaded" && (
                    <button
                      type="button"
                      onClick={() => deleteFile(asset.filename)}
                      className="p-1.5 rounded-lg border border-red-500/20 text-red-400 hover:bg-red-500/10"
                      title="Delete uploaded file"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
