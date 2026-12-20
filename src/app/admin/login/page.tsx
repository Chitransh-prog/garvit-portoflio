import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: "Admin Sign In",
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen bg-[#0b0b0e] text-[#f5f5f4] flex items-center justify-center p-6 relative overflow-hidden">
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(50vw 50vw at 100% 0, rgba(255,122,26,0.22), transparent 65%), radial-gradient(40vw 40vw at 0 100%, rgba(255,138,61,0.1), transparent 65%)",
        }}
      />

      <div className="relative w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-lg font-extrabold tracking-tight"
          >
            <span className="h-9 w-9 rounded-xl bg-[#ff8a3d] text-[#140600] font-black grid place-items-center">
              GG
            </span>
            <span>
              Garvit Gupta<span className="text-[#ff8a3d]">.</span>
            </span>
          </Link>
          <h1 className="text-2xl font-bold tracking-tight pt-2">
            Admin Console
          </h1>
          <p className="text-sm text-[#a5a5ae]">
            Sign in with your administrator credentials to publish projects and manage site content.
          </p>
        </div>

        <div className="rounded-2xl bg-[#15151a] border border-white/10 p-7 shadow-2xl shadow-black/50">
          <Suspense fallback={<div className="text-sm text-[#a5a5ae]">Loading...</div>}>
            <LoginForm />
          </Suspense>
        </div>

        <p className="text-center text-xs text-[#a5a5ae]">
          Secured with HS256 JWT · HttpOnly Cookies · bcrypt Hashing
          <br />
          <Link href="/" className="text-[#ff8a3d] hover:underline mt-2 inline-block">
            ← Back to portfolio
          </Link>
        </p>
      </div>
    </div>
  );
}
