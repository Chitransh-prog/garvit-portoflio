"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, Lock, Mail, Loader2 } from "lucide-react";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Sign in failed");
        return;
      }

      const next = searchParams.get("next");
      const safeNext =
        next && next.startsWith("/admin") && next !== "/admin/login"
          ? next
          : "/admin";

      router.push(safeNext);
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="admin-email" className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">
          Email Address
        </label>
        <div className="relative">
          <Mail className="w-4 h-4 text-[#a5a5ae] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="admin-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@garvitgupta.design"
            autoComplete="email"
            required
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0b0b0e] border border-white/10 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-[#ff8a3d] transition"
          />
        </div>
      </div>

      <div>
        <label htmlFor="admin-password" className="block text-xs font-semibold text-[#a5a5ae] mb-1.5">
          Password
        </label>
        <div className="relative">
          <Lock className="w-4 h-4 text-[#a5a5ae] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="admin-password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            autoComplete="current-password"
            required
            className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-[#0b0b0e] border border-white/10 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-[#ff8a3d] transition"
          />
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#a5a5ae] hover:text-white"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {error && (
        <div className="px-3.5 py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300 font-medium">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#ff8a3d] text-[#140600] font-bold text-sm hover:brightness-110 transition disabled:opacity-60"
      >
        {loading && <Loader2 className="w-4 h-4 animate-spin" />}
        {loading ? "Signing in..." : "Sign in to Admin"}
      </button>
    </form>
  );
}
