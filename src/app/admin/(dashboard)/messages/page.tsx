"use client";

import { useEffect, useMemo, useState } from "react";
import { Mail, Archive, Trash2, CheckCircle2, Circle, Loader2, Reply } from "lucide-react";
import type { ContactMessage } from "@/lib/types";

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<"all" | "unread" | "read" | "archived">("all");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/messages");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load messages");
      setMessages(data.messages || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load inbox");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    if (filter === "all") return messages;
    return messages.filter((m) => m.status === filter);
  }, [messages, filter]);

  const setStatus = async (id: string, status: ContactMessage["status"]) => {
    try {
      const res = await fetch(`/api/admin/messages/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Update failed");
      setMessages((prev) => prev.map((m) => (m.id === id ? data.message : m)));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed");
    }
  };

  const remove = async (id: string) => {
    if (!window.confirm("Delete this message permanently?")) return;
    try {
      const res = await fetch(`/api/admin/messages/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      setMessages((prev) => prev.filter((m) => m.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Inbox</h1>
          <p className="text-sm text-[#a5a5ae] mt-1">
            Contact form inquiries submitted from /contact.
          </p>
        </div>
        <div className="flex gap-1.5 bg-[#15151a] border border-white/10 p-1 rounded-xl">
          {(["all", "unread", "read", "archived"] as const).map((tab) => (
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
          <Loader2 className="w-4 h-4 animate-spin" /> Loading inbox...
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl bg-[#15151a] border border-white/10 p-16 text-center text-[#a5a5ae]">
          <Mail className="w-8 h-8 mx-auto opacity-40 mb-3" />
          <p className="text-sm font-medium">No messages in this view.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((msg) => (
            <div
              key={msg.id}
              className={`rounded-2xl bg-[#15151a] border p-5 space-y-3 ${
                msg.status === "unread" ? "border-[#ff8a3d]/50" : "border-white/10"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    {msg.status === "unread" && (
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ff8a3d]" />
                    )}
                    <span className="text-base font-bold text-white">{msg.subject}</span>
                  </div>
                  <div className="text-xs text-[#a5a5ae]">
                    From <span className="text-white font-medium">{msg.name}</span>
                    {msg.email ? ` <${msg.email}>` : ""} ·{" "}
                    {new Date(msg.createdAt).toLocaleString()}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {msg.email && (
                    <a
                      href={`mailto:${msg.email}?subject=${encodeURIComponent(`Re: ${msg.subject}`)}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#ff8a3d] text-[#140600] text-xs font-bold hover:brightness-110"
                    >
                      <Reply className="w-3.5 h-3.5" /> Reply
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setStatus(msg.id, msg.status === "read" ? "unread" : "read")}
                    title={msg.status === "read" ? "Mark unread" : "Mark read"}
                    className="p-2 rounded-lg border border-white/10 text-[#a5a5ae] hover:text-white hover:bg-white/10"
                  >
                    {msg.status === "read" ? (
                      <Circle className="w-4 h-4" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setStatus(msg.id, "archived")}
                    title="Archive"
                    className="p-2 rounded-lg border border-white/10 text-[#a5a5ae] hover:text-white hover:bg-white/10"
                  >
                    <Archive className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(msg.id)}
                    title="Delete"
                    className="p-2 rounded-lg border border-red-500/20 text-red-400 hover:bg-red-500/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="text-sm text-[#f5f5f4]/90 whitespace-pre-wrap leading-relaxed bg-[#0b0b0e] rounded-xl p-4 border border-white/[0.06]">
                {msg.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
