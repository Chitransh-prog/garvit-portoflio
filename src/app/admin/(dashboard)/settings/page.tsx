"use client";

import { useEffect, useState } from "react";
import { Save, Shield, Loader2, Upload, FileText } from "lucide-react";
import type { SiteSettings } from "@/lib/types";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsMsg, setSettingsMsg] = useState("");
  const [settingsErr, setSettingsErr] = useState("");
  const [uploadingResume, setUploadingResume] = useState(false);
  const [resumeMsg, setResumeMsg] = useState("");

  // Account form
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [savingAcc, setSavingAcc] = useState(false);
  const [accMsg, setAccMsg] = useState("");
  const [accErr, setAccErr] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const [contentRes, meRes] = await Promise.all([
          fetch("/api/admin/content"),
          fetch("/api/auth/me"),
        ]);
        const contentData = await contentRes.json();
        const meData = await meRes.json();
        if (contentRes.ok) setSettings(contentData.settings);
        if (meRes.ok && meData.user) {
          setName(meData.user.name);
          setEmail(meData.user.email);
        }
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSavingSettings(true);
    setSettingsMsg("");
    setSettingsErr("");
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save settings");
      setSettings(data.settings);
      setSettingsMsg("Site settings saved.");
    } catch (err) {
      setSettingsErr(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSavingSettings(false);
    }
  };

  const uploadResumePdf = async (file: File) => {
    setUploadingResume(true);
    setResumeMsg("");
    setSettingsErr("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/resume", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Resume upload failed");
      setSettings((prev) => (prev ? { ...prev, resumeUrl: data.url } : prev));
      setResumeMsg("Resume PDF uploaded and live on download buttons.");
    } catch (err) {
      setSettingsErr(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploadingResume(false);
    }
  };

  const updateAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingAcc(true);
    setAccMsg("");
    setAccErr("");
    try {
      const res = await fetch("/api/auth/password", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          currentPassword,
          newPassword: newPassword || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Account update failed");
      setCurrentPassword("");
      setNewPassword("");
      setAccMsg("Admin credentials updated and JWT rotated.");
    } catch (err) {
      setAccErr(err instanceof Error ? err.message : "Update failed");
    } finally {
      setSavingAcc(false);
    }
  };

  const inputCls =
    "w-full px-3.5 py-2.5 rounded-xl bg-[#0b0b0e] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff8a3d]";

  if (loading || !settings) {
    return (
      <div className="py-16 flex items-center justify-center gap-2 text-sm text-[#a5a5ae]">
        <Loader2 className="w-4 h-4 animate-spin" /> Loading settings...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings & Account</h1>
        <p className="text-sm text-[#a5a5ae] mt-1">
          Configure SEO metadata, contact channels, default theme, and JWT admin credentials.
        </p>
      </div>

      {/* Site Settings */}
      <form
        onSubmit={saveSettings}
        className="rounded-2xl bg-[#15151a] border border-white/10 p-6 space-y-5"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-base font-bold text-white">Site & Contact Configuration</h2>
          <button
            type="submit"
            disabled={savingSettings}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#ff8a3d] text-[#140600] text-sm font-bold hover:brightness-110 disabled:opacity-60"
          >
            {savingSettings ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save Settings
          </button>
        </div>

        {settingsErr && (
          <div className="px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300">
            {settingsErr}
          </div>
        )}
        {settingsMsg && (
          <div className="px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300">
            {settingsMsg}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Site Name</label>
            <input
              value={settings.siteName}
              onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">
              Canonical Site URL (SEO / Sitemap)
            </label>
            <input
              type="url"
              value={settings.siteUrl || ""}
              onChange={(e) => setSettings({ ...settings, siteUrl: e.target.value })}
              placeholder="https://yourdomain.com"
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Default Theme</label>
            <select
              value={settings.defaultTheme}
              onChange={(e) =>
                setSettings({ ...settings, defaultTheme: e.target.value as "dark" | "light" })
              }
              className={inputCls}
            >
              <option value="dark">Dark</option>
              <option value="light">Light</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">SEO Meta Title</label>
            <input
              value={settings.metaTitle}
              onChange={(e) => setSettings({ ...settings, metaTitle: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Footer Big Wordmark</label>
            <input
              value={settings.footerBigWordmark}
              onChange={(e) => setSettings({ ...settings, footerBigWordmark: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">SEO Meta Description</label>
          <textarea
            rows={2}
            value={settings.metaDescription}
            onChange={(e) => setSettings({ ...settings, metaDescription: e.target.value })}
            className={inputCls}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/10">
          <div>
            <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Phone Display</label>
            <input
              value={settings.phone}
              onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Phone Raw (tel:)</label>
            <input
              value={settings.phoneRaw}
              onChange={(e) => setSettings({ ...settings, phoneRaw: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Public Email</label>
            <input
              type="email"
              value={settings.email}
              onChange={(e) => setSettings({ ...settings, email: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">WhatsApp URL</label>
            <input
              value={settings.whatsappUrl}
              onChange={(e) => setSettings({ ...settings, whatsappUrl: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Behance URL</label>
            <input
              value={settings.behanceUrl}
              onChange={(e) => setSettings({ ...settings, behanceUrl: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Instagram URL</label>
            <input
              value={settings.instagramUrl}
              onChange={(e) => setSettings({ ...settings, instagramUrl: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Full Address</label>
            <input
              value={settings.address || ""}
              onChange={(e) => setSettings({ ...settings, address: e.target.value })}
              placeholder="35, Jangpura Rd, Bhogal, New Delhi - 110014"
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Resume Download URL</label>
            <input
              value={settings.resumeUrl || ""}
              onChange={(e) => setSettings({ ...settings, resumeUrl: e.target.value })}
              placeholder="/api/resume"
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Behance Handle Label</label>
            <input
              value={settings.behanceLabel || ""}
              onChange={(e) => setSettings({ ...settings, behanceLabel: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Instagram Handle Label</label>
            <input
              value={settings.instagramLabel || ""}
              onChange={(e) => setSettings({ ...settings, instagramLabel: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Figma Base URL</label>
            <input
              value={settings.figmaBaseUrl || ""}
              onChange={(e) => setSettings({ ...settings, figmaBaseUrl: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Footer CTA Lead Text</label>
            <input
              value={settings.footerCtaText || ""}
              onChange={(e) => setSettings({ ...settings, footerCtaText: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Footer CTA Accent Word</label>
            <input
              value={settings.footerCtaAccent || ""}
              onChange={(e) => setSettings({ ...settings, footerCtaAccent: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Footer CTA Button</label>
            <input
              value={settings.footerCtaButton || ""}
              onChange={(e) => setSettings({ ...settings, footerCtaButton: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Footer Tagline</label>
            <input
              value={settings.footerTagline || ""}
              onChange={(e) => setSettings({ ...settings, footerTagline: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>

        {/* Resume PDF direct uploader */}
        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-10 w-10 rounded-xl bg-[#ff8a3d]/15 text-[#ff8a3d] grid place-items-center">
              <FileText className="w-5 h-5" />
            </span>
            <div>
              <div className="text-sm font-bold text-white">Replace Resume PDF</div>
              <div className="text-xs text-[#a5a5ae]">
                Uploads instantly to all Download &amp; Preview buttons (PDF, max 15MB).
              </div>
              {resumeMsg && (
                <div className="text-xs text-emerald-300 font-semibold mt-1">{resumeMsg}</div>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/api/resume?preview=1"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl border border-white/10 text-xs font-semibold text-white hover:bg-white/10"
            >
              Preview Current
            </a>
            <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#ff8a3d] text-[#140600] text-xs font-bold cursor-pointer hover:brightness-110">
              {uploadingResume ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
              {uploadingResume ? "Uploading..." : "Upload New PDF"}
              <input
                type="file"
                accept="application/pdf,.pdf"
                className="hidden"
                disabled={uploadingResume}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) uploadResumePdf(file);
                  e.target.value = "";
                }}
              />
            </label>
          </div>
        </div>
      </form>

      {/* Admin Security */}
      <form
        onSubmit={updateAccount}
        className="rounded-2xl bg-[#15151a] border border-white/10 p-6 space-y-4"
      >
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-[#ff8a3d]" />
          <h2 className="text-base font-bold text-white">JWT Admin Account</h2>
        </div>
        <p className="text-xs text-[#a5a5ae]">
          Changing your email or password re-signs a fresh HS256 JWT cookie automatically.
        </p>

        {accErr && (
          <div className="px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300">
            {accErr}
          </div>
        )}
        {accMsg && (
          <div className="px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300">
            {accMsg}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Admin Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className={inputCls} required />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">Admin Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputCls}
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">
              Current Password *
            </label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className={inputCls}
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">
              New Password (optional, min 8 chars)
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className={inputCls}
              placeholder="Leave blank to keep current"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={savingAcc}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#ff8a3d] text-[#140600] text-sm font-bold hover:brightness-110 disabled:opacity-60"
        >
          {savingAcc && <Loader2 className="w-4 h-4 animate-spin" />}
          Update Credentials
        </button>
      </form>
    </div>
  );
}
