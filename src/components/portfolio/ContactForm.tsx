"use client";

import { useState } from "react";
import { Send, Mail, CheckCircle2 } from "lucide-react";

export function ContactForm({ email }: { email: string }) {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email: senderEmail,
          subject,
          message,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus({ type: "err", text: data.error || "Could not send message." });
      } else {
        setStatus({
          type: "ok",
          text: "Message received! I’ll get back to you shortly.",
        });
        setName("");
        setSenderEmail("");
        setSubject("");
        setMessage("");
      }
    } catch {
      setStatus({ type: "err", text: "Network error. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${message}\n\n${name}`)}`;
  const fieldCls =
    "w-full px-4 py-3 rounded-xl bg-[var(--dj-bg)] border border-[var(--dj-card-border)] text-sm focus:outline-none focus:border-[var(--dj-fg)] transition";

  return (
    <form onSubmit={handleSubmit} className="dj-card p-7 sm:p-9 space-y-4" data-aos="fade-left">
      <div className="space-y-1 mb-2">
        <h2 className="text-xl font-extrabold tracking-tight">Send a message</h2>
        <p className="text-xs text-[var(--dj-muted)]">
          Drops straight into the inbox — or open your email app below.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <input
          name="n"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          aria-label="Name"
          required
          className={fieldCls}
        />
        <input
          name="e"
          type="email"
          value={senderEmail}
          onChange={(e) => setSenderEmail(e.target.value)}
          placeholder="Your email (optional)"
          aria-label="Email"
          className={fieldCls}
        />
      </div>

      <input
        name="s"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        placeholder="What do you need?"
        aria-label="Subject"
        required
        className={fieldCls}
      />

      <textarea
        name="m"
        rows={6}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Tell me about your project, timeline, and goals..."
        aria-label="Message"
        required
        className={fieldCls}
      />

      {status && (
        <div
          className={`flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-semibold ${
            status.type === "ok"
              ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
              : "bg-red-500/12 text-red-700 dark:text-red-300 border border-red-500/30"
          }`}
        >
          {status.type === "ok" && <CheckCircle2 className="w-4 h-4 shrink-0" />}
          {status.text}
        </div>
      )}

      <div className="flex flex-wrap gap-2.5 pt-2">
        <button type="submit" disabled={submitting} className="dj-btn-dark disabled:opacity-60">
          <Send className="w-4 h-4" />
          {submitting ? "Sending..." : "Send message"}
        </button>
        <a href={mailtoHref} className="dj-btn-light">
          <Mail className="w-4 h-4" />
          Open email app
        </a>
      </div>
    </form>
  );
}
