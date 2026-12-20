"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Moon, Sun, Menu, X, Download } from "lucide-react";
import type { SiteSettings } from "@/lib/types";
import { MotionProvider } from "./MotionProvider";
import { SiteIcon } from "./SiteIcons";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteShell({
  settings,
  children,
}: {
  settings: SiteSettings;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">(settings.defaultTheme || "light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = window.localStorage.getItem("dj-theme");
      if (saved === "dark" || saved === "light") {
        setTheme(saved);
        document.documentElement.dataset.theme = saved;
      } else {
        document.documentElement.dataset.theme = settings.defaultTheme || "light";
      }
    } catch {
      // ignore storage errors
    }
  }, [settings.defaultTheme]);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem("dj-theme", theme);
    } catch {
      // ignore
    }
  }, [theme, mounted]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <MotionProvider>
      <div className="dj-shell">
        {/* Minimal Centered Top Header */}
        <header className="dj-header">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
            {/* Left spacer / mobile brand */}
            <div className="flex items-center gap-3 w-28 sm:w-36">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle color theme"
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold border border-[var(--dj-card-border)] bg-[var(--dj-bg-elev)] hover:border-[var(--dj-fg)] transition"
              >
                {mounted && theme === "dark" ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-400" />
                    <span className="hidden sm:inline">Light</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Dark</span>
                  </>
                )}
              </button>
            </div>

            {/* Centered playful brand mark */}
            <Link
              href="/"
              className="inline-flex items-center gap-2 group"
              aria-label={settings.siteName}
            >
              <span className="w-7 h-7 rounded-full overflow-hidden border border-[var(--dj-card-border)] bg-[#111111] shrink-0">
                <img
                  src={settings.avatar}
                  alt=""
                  className="w-full h-full object-cover object-top"
                />
              </span>
              <span className="text-[15px] font-extrabold tracking-tight flex items-center gap-1">
                {settings.siteName}
                <span className="text-[var(--dj-coral)]">.</span>
              </span>
            </Link>

            {/* Right CTA / Mobile Menu */}
            <div className="flex items-center justify-end gap-2 w-28 sm:w-36">
              <a
                href={settings.resumeUrl || "/api/resume"}
                download="Garvit-Gupta-Resume.pdf"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold bg-[#111111] text-white dark:bg-[#f5f3ee] dark:text-[#111111] hover:opacity-90 transition"
              >
                <Download className="w-3.5 h-3.5" />
                Resume
              </a>
              <button
                type="button"
                className="sm:hidden p-2 rounded-full border border-[var(--dj-card-border)] bg-[var(--dj-bg-elev)]"
                onClick={() => setMenuOpen((o) => !o)}
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Mobile dropdown menu */}
          {menuOpen && (
            <div className="sm:hidden border-t border-[var(--dj-line)] bg-[var(--dj-bg)] px-5 py-4 space-y-1">
              {NAV_LINKS.map((item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                      active
                        ? "bg-[var(--dj-pill-bg)] text-[var(--dj-pill-fg)]"
                        : "text-[var(--dj-muted)] hover:text-[var(--dj-fg)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <a
                href={settings.resumeUrl || "/api/resume"}
                download="Garvit-Gupta-Resume.pdf"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-[var(--dj-fg)]"
              >
                <Download className="w-4 h-4" />
                Download Resume (PDF)
              </a>
            </div>
          )}
        </header>

        <main>{children}</main>

        {/* Neo-Editorial Footer */}
        <footer className="relative border-t border-[var(--dj-line)] bg-[var(--dj-bg-elev)] mt-24 pb-32">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-[var(--dj-line)]" data-aos="fade-up">
              <div className="space-y-3 max-w-lg">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--dj-muted)]">
                  <span className="dj-pulse-dot" />
                  Available for projects
                </span>
                <h2 className="dj-display text-4xl sm:text-5xl font-extrabold">
                  {settings.footerCtaText}{" "}
                  <span className="dj-serif italic font-normal text-[var(--dj-coral)]">
                    {settings.footerCtaAccent}
                  </span>
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={settings.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dj-btn-dark"
                >
                  {settings.footerCtaButton}
                </a>
                <Link href="/contact" className="dj-btn-light">
                  Send a brief
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 text-sm">
              <div className="col-span-2 md:col-span-1 space-y-2.5">
                <div className="text-lg font-extrabold tracking-tight">
                  {settings.siteName}
                  <span className="text-[var(--dj-coral)]">.</span>
                </div>
                <p className="text-[var(--dj-muted)] leading-relaxed max-w-xs">
                  {settings.footerTagline}
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--dj-muted)] mb-3">
                  Explore
                </div>
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block font-medium hover:text-[var(--dj-coral)] transition"
                  >
                    {item.label}
                  </Link>
                ))}
                <a
                  href={settings.resumeUrl || "/api/resume"}
                  download="Garvit-Gupta-Resume.pdf"
                  className="inline-flex items-center gap-1.5 font-semibold text-[var(--dj-coral)] hover:underline transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download Resume
                </a>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--dj-muted)] mb-3">
                  Contact
                </div>
                <a
                  href={`tel:${settings.phoneRaw}`}
                  className="flex items-center gap-2 font-medium hover:text-[var(--dj-coral)] transition break-all"
                >
                  <span className="w-4 h-4 [&_svg]:w-4 [&_svg]:h-4 [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:stroke-2">
                    <SiteIcon name="tel" />
                  </span>
                  {settings.phone}
                </a>
                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-center gap-2 font-medium hover:text-[var(--dj-coral)] transition break-all"
                >
                  <span className="w-4 h-4 [&_svg]:w-4 [&_svg]:h-4 [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:stroke-2">
                    <SiteIcon name="mail" />
                  </span>
                  {settings.email}
                </a>
                <a
                  href={settings.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-medium hover:text-[var(--dj-coral)] transition"
                >
                  <span className="w-4 h-4 [&_svg]:w-4 [&_svg]:h-4 [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:stroke-2">
                    <SiteIcon name="wa" />
                  </span>
                  WhatsApp
                </a>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--dj-muted)] mb-3">
                  Follow
                </div>
                <a
                  href={settings.behanceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-medium hover:text-[var(--dj-coral)] transition"
                >
                  <span className="w-4 h-4 [&_svg]:w-4 [&_svg]:h-4 [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:stroke-2">
                    <SiteIcon name="be" />
                  </span>
                  Behance
                </a>
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-medium hover:text-[var(--dj-coral)] transition"
                >
                  <span className="w-4 h-4 [&_svg]:w-4 [&_svg]:h-4 [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:stroke-2">
                    <SiteIcon name="ig" />
                  </span>
                  Instagram
                </a>
              </div>
            </div>

            <div className="pt-8 border-t border-[var(--dj-line)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--dj-muted)]">
              <span>
                © {new Date().getFullYear()} {settings.siteName}. All rights reserved.
              </span>
              <span>{settings.address || settings.aboutLocation}</span>
            </div>
          </div>
        </footer>

        {/* Signature Floating Bottom Pill Dock */}
        <div className="dj-dock-wrap" data-gsap="dock">
          <nav className="dj-dock" aria-label="Floating navigation">
            <Link
              href="/"
              className="w-8 h-8 rounded-full !p-0 grid place-items-center bg-white/10 overflow-hidden shrink-0"
              aria-label="Home"
            >
              <img src={settings.avatar} alt="" className="w-full h-full object-cover object-top" />
            </Link>
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={active ? "is-active" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={settings.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center !bg-[#F04422] !text-white hover:brightness-110"
            >
              Chat
            </a>
          </nav>
        </div>
      </div>
    </MotionProvider>
  );
}
