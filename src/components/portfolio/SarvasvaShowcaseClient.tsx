"use client";

import { useEffect, useState } from "react";
import { BotanicalCornerBranch, FloatingLeaf } from "./BotanicalVectors";
import { Check, ChevronLeft, ChevronRight, Copy, ExternalLink, Instagram, X, ZoomIn } from "lucide-react";

export interface SarvasvaPiece {
  src: string;
  title: string;
  category: "Identity" | "Packaging" | "Clinic Print" | "Outdoor Signage";
  note: string;
  layout?: "panoramic" | "landscape" | "portrait" | "tall";
}

const SWATCHES = [
  { name: "Deep Ayurveda Green", hex: "#143321", text: "#FAF7F2" },
  { name: "Botanical Leaf", hex: "#1F4A2C", text: "#FAF7F2" },
  { name: "Saffron / Leaf Orange", hex: "#E86A2C", text: "#140800" },
  { name: "Warm Cream", hex: "#F7F3EA", text: "#143321" },
  { name: "Ink Forest", hex: "#0D1A12", text: "#FAF7F2" },
];

const CATEGORIES = ["All", "Identity", "Packaging", "Clinic Print", "Outdoor Signage"] as const;

export function SarvasvaShowcaseClient({
  pieces,
  flowSteps,
  instagramUrl,
  instagramHandle,
}: {
  pieces: SarvasvaPiece[];
  flowSteps: { t: string; d: string }[];
  instagramUrl: string;
  instagramHandle: string;
}) {
  const [activeCat, setActiveCat] = useState<(typeof CATEGORIES)[number]>("All");
  const [flowIdx, setFlowIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [copiedHex, setCopiedHex] = useState("");
  const [copiedHandle, setCopiedHandle] = useState(false);

  const filtered =
    activeCat === "All" ? pieces : pieces.filter((p) => p.category === activeCat);

  const copyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(""), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  const copyHandle = async () => {
    try {
      await navigator.clipboard.writeText(`@${instagramHandle}`);
      setCopiedHandle(true);
      setTimeout(() => setCopiedHandle(false), 1800);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight")
        setLightboxIdx((i) => (i === null ? null : (i + 1) % filtered.length));
      if (e.key === "ArrowLeft")
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + filtered.length) % filtered.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, filtered.length]);

  const activeFlow = flowSteps[flowIdx];
  const activePiece = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  return (
    <>
      {/* Brand Color System */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8" data-aos="fade-up">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1f4a2c] dark:text-[#7ed499] mb-2">
              Visual Identity System
            </p>
            <h2 className="dj-display text-3xl sm:text-5xl font-extrabold">
              Palette &amp;{" "}
              <span className="dj-serif italic font-normal text-[#E86A2C]">
                typography
              </span>
            </h2>
          </div>
          <p className="text-xs text-[var(--dj-muted)]">Click any swatch to copy hex</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5" data-aos="fade-up">
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-5 gap-3">
            {SWATCHES.map((sw) => (
              <button
                key={sw.hex}
                type="button"
                onClick={() => copyHex(sw.hex)}
                className="group relative h-36 sm:h-44 rounded-2xl p-4 flex flex-col justify-between text-left border border-black/10 shadow-sm transition hover:-translate-y-1 cursor-pointer"
                style={{ backgroundColor: sw.hex, color: sw.text }}
              >
                <span className="self-end opacity-70 group-hover:opacity-100 transition">
                  {copiedHex === sw.hex ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </span>
                <div>
                  <div className="text-xs font-bold leading-tight">{sw.name}</div>
                  <div className="text-[11px] opacity-80 font-mono mt-0.5">
                    {copiedHex === sw.hex ? "Copied!" : sw.hex}
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-4 rounded-2xl bg-[#143321] text-[#F7F3EA] p-6 border border-black/10 flex flex-col justify-between shadow-lg">
            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFAD75]">
              Wordmark Pairing
            </div>
            <div className="py-3">
              <div className="dj-serif text-5xl leading-none tracking-tight">
                Aa Bb
              </div>
              <div className="text-sm text-[#d8e4da] mt-2">
                Classical serif authority paired with clean modern labels across every pouch, brochure, and street signboard.
              </div>
            </div>
            <div className="text-[11px] font-semibold tracking-[0.12em] uppercase opacity-75">
              Serif Wordmark × Leaf Orange Accent
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Flow Walkthrough */}
      {flowSteps.length > 0 && activeFlow && (
        <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
          <h2 className="dj-display text-3xl sm:text-5xl font-extrabold mb-8" data-aos="fade-up">
            Brand rollout{" "}
            <span className="dj-serif italic font-normal text-[#1f4a2c] dark:text-[#7ed499]">
              system
            </span>
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" data-aos="fade-up">
            <div className="lg:col-span-5 flex flex-col gap-2.5" role="tablist">
              {flowSteps.map((step, idx) => {
                const active = idx === flowIdx;
                return (
                  <button
                    key={step.t}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFlowIdx(idx)}
                    className={`flex items-center gap-3.5 text-left px-5 py-4 rounded-2xl border transition ${
                      active
                        ? "bg-[#143321] text-[#F7F3EA] border-[#143321] shadow-lg"
                        : "bg-[var(--dj-bg-elev)] border-[var(--dj-card-border)] hover:border-[#1f4a2c]"
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-full text-xs font-extrabold grid place-items-center shrink-0 ${
                        active
                          ? "bg-[#E86A2C] text-[#140800]"
                          : "bg-[var(--dj-bg)] text-[var(--dj-muted)]"
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span className="text-sm font-bold">{step.t}</span>
                  </button>
                );
              })}
            </div>
            <div className="lg:col-span-7 rounded-3xl bg-[#F7F3EA] text-[#143321] border border-[#143321]/15 p-8 sm:p-12 flex flex-col justify-center min-h-[260px] shadow-sm">
              <span className="dj-space text-6xl font-bold text-[#E86A2C] leading-none">
                {String(flowIdx + 1).padStart(2, "0")}
              </span>
              <h3 className="dj-serif text-4xl font-normal mt-3">
                {activeFlow.t}
              </h3>
              <p className="text-base text-[#143321]/80 leading-relaxed mt-3 max-w-xl">
                {activeFlow.d}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Filterable Full Showcase Gallery */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8" data-aos="fade-up">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#E86A2C] mb-2">
              Complete Deliverables
            </p>
            <h2 className="dj-display text-3xl sm:text-5xl font-extrabold">
              Every brand{" "}
              <span className="dj-serif italic font-normal text-[#1f4a2c] dark:text-[#7ed499]">
                touchpoint
              </span>
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="Filter Sarvasva Naturals work"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCat === cat;
              const count =
                cat === "All"
                  ? pieces.length
                  : pieces.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveCat(cat);
                    setLightboxIdx(null);
                  }}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold border transition ${
                    active
                      ? "bg-[#143321] text-[#F7F3EA] border-[#143321]"
                      : "bg-[var(--dj-bg-elev)] text-[var(--dj-muted)] border-[var(--dj-card-border)] hover:border-[#143321] hover:text-[var(--dj-fg)]"
                  }`}
                >
                  {cat} <span className="opacity-70 ml-0.5">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {activeCat === "All" ? (
          <div className="space-y-6">
            {/* Row 1: Matched Landscape Pair (1100x777, ratio 1.42) */}
            {(() => {
              const row = pieces.filter((p) => p.layout === "landscape");
              if (row.length === 0) return null;
              return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
                  {row.map((piece) => {
                    const idx = filtered.indexOf(piece);
                    return (
                      <button
                        key={piece.src}
                        type="button"
                        onClick={() => setLightboxIdx(idx)}
                        data-aos="fade-up"
                        className="dj-card group relative overflow-hidden text-left cursor-zoom-in flex flex-col"
                      >
                        <div className="relative w-full overflow-hidden bg-[#143321]">
                          <img
                            src={piece.src}
                            alt={`Sarvasva Naturals — ${piece.title}`}
                            loading="lazy"
                            className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#143321]/85 backdrop-blur-sm text-[11px] font-bold text-[#F7F3EA]">
                            {piece.category}
                          </span>
                          <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-black/60 text-white grid place-items-center opacity-0 group-hover:opacity-100 transition">
                            <ZoomIn className="w-4 h-4" />
                          </span>
                        </div>
                        <div className="p-4">
                          <div className="text-sm font-extrabold">{piece.title}</div>
                          <div className="text-xs text-[var(--dj-muted)] mt-0.5">
                            {piece.note}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              );
            })()}

            {/* Row 2: Matched Portrait Trio (ratio ~0.71–0.75) */}
            {(() => {
              const row = pieces.filter((p) => p.layout === "portrait");
              if (row.length === 0) return null;
              return (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 items-stretch">
                  {row.map((piece, i) => {
                    const idx = filtered.indexOf(piece);
                    return (
                      <button
                        key={piece.src}
                        type="button"
                        onClick={() => setLightboxIdx(idx)}
                        data-aos="fade-up"
                        data-aos-delay={i * 60}
                        className="dj-card group relative overflow-hidden text-left cursor-zoom-in flex flex-col"
                      >
                        <div className="relative w-full overflow-hidden bg-[#143321]/5">
                          <img
                            src={piece.src}
                            alt={`Sarvasva Naturals — ${piece.title}`}
                            loading="lazy"
                            className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#143321]/85 backdrop-blur-sm text-[11px] font-bold text-[#F7F3EA]">
                            {piece.category}
                          </span>
                          <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-black/60 text-white grid place-items-center opacity-0 group-hover:opacity-100 transition">
                            <ZoomIn className="w-4 h-4" />
                          </span>
                        </div>
                        <div className="p-4 mt-auto">
                          <div className="text-sm font-extrabold">{piece.title}</div>
                          <div className="text-xs text-[var(--dj-muted)] mt-0.5">
                            {piece.note}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              );
            })()}

            {/* Row 3: Full-Width Panoramic Strip Cards (ratio 3.5–4.0 — zero crop!) */}
            {pieces
              .filter((p) => p.layout === "panoramic")
              .map((piece) => {
                const idx = filtered.indexOf(piece);
                return (
                  <button
                    key={piece.src}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    data-aos="fade-up"
                    className="dj-card group relative w-full overflow-hidden text-left cursor-zoom-in block"
                  >
                    <div className="relative w-full overflow-hidden bg-[#143321]/5">
                      <img
                        src={piece.src}
                        alt={`Sarvasva Naturals — ${piece.title}`}
                        loading="lazy"
                        className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.015]"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#143321]/85 backdrop-blur-sm text-[11px] font-bold text-[#F7F3EA]">
                        {piece.category}
                      </span>
                      <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-black/60 text-white grid place-items-center opacity-0 group-hover:opacity-100 transition">
                        <ZoomIn className="w-4 h-4" />
                      </span>
                    </div>
                    <div className="p-4 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-sm font-extrabold">{piece.title}</div>
                        <div className="text-xs text-[var(--dj-muted)] mt-0.5">
                          {piece.note}
                        </div>
                      </div>
                      <span className="text-[11px] font-semibold text-[var(--dj-muted)]">
                        Full panoramic view · Click to zoom
                      </span>
                    </div>
                  </button>
                );
              })}

            {/* Row 4: Tall Vertical Pair (standee 0.40 + night 0.56 — balanced natural height!) */}
            {(() => {
              const row = pieces.filter((p) => p.layout === "tall");
              if (row.length === 0) return null;
              return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start max-w-4xl mx-auto">
                  {row.map((piece, i) => {
                    const idx = filtered.indexOf(piece);
                    return (
                      <button
                        key={piece.src}
                        type="button"
                        onClick={() => setLightboxIdx(idx)}
                        data-aos="fade-up"
                        data-aos-delay={i * 70}
                        className="dj-card group relative overflow-hidden text-left cursor-zoom-in block w-full"
                      >
                        <div className="relative w-full overflow-hidden bg-[#0f2417] p-3 flex items-center justify-center">
                          <img
                            src={piece.src}
                            alt={`Sarvasva Naturals — ${piece.title}`}
                            loading="lazy"
                            className="w-auto max-w-full max-h-[640px] h-auto rounded-xl block transition-transform duration-500 group-hover:scale-[1.02]"
                          />
                          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#143321]/85 backdrop-blur-sm text-[11px] font-bold text-[#F7F3EA]">
                            {piece.category}
                          </span>
                          <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-black/60 text-white grid place-items-center opacity-0 group-hover:opacity-100 transition">
                            <ZoomIn className="w-4 h-4" />
                          </span>
                        </div>
                        <div className="p-4">
                          <div className="text-sm font-extrabold">{piece.title}</div>
                          <div className="text-xs text-[var(--dj-muted)] mt-0.5">
                            {piece.note}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              );
            })()}
          </div>
        ) : (
          /* Filtered view: every image tightly hugs its own natural ratio with zero cropping */
          <div className="space-y-5">
            {filtered
              .filter((p) => p.layout === "panoramic")
              .map((piece) => {
                const idx = filtered.indexOf(piece);
                return (
                  <button
                    key={piece.src}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    data-aos="fade-up"
                    className="dj-card group relative w-full overflow-hidden text-left cursor-zoom-in block"
                  >
                    <div className="relative w-full overflow-hidden bg-[#143321]/5">
                      <img
                        src={piece.src}
                        alt={`Sarvasva Naturals — ${piece.title}`}
                        loading="lazy"
                        className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.015]"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#143321]/85 backdrop-blur-sm text-[11px] font-bold text-[#F7F3EA]">
                        {piece.category}
                      </span>
                    </div>
                    <div className="p-4">
                      <div className="text-sm font-extrabold">{piece.title}</div>
                      <div className="text-xs text-[var(--dj-muted)] mt-0.5">{piece.note}</div>
                    </div>
                  </button>
                );
              })}

            <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
              {filtered
                .filter((p) => p.layout !== "panoramic")
                .map((piece) => {
                  const idx = filtered.indexOf(piece);
                  return (
                    <button
                      key={piece.src}
                      type="button"
                      onClick={() => setLightboxIdx(idx)}
                      data-aos="fade-up"
                      className="dj-card group relative w-full overflow-hidden text-left cursor-zoom-in block break-inside-avoid"
                    >
                      <div className="relative w-full overflow-hidden bg-[#143321]/5">
                        <img
                          src={piece.src}
                          alt={`Sarvasva Naturals — ${piece.title}`}
                          loading="lazy"
                          className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#143321]/85 backdrop-blur-sm text-[11px] font-bold text-[#F7F3EA]">
                          {piece.category}
                        </span>
                      </div>
                      <div className="p-4">
                        <div className="text-sm font-extrabold">{piece.title}</div>
                        <div className="text-xs text-[var(--dj-muted)] mt-0.5">{piece.note}</div>
                      </div>
                    </button>
                  );
                })}
            </div>
          </div>
        )}
      </section>

      {/* Instagram Spotlight Band */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-12">
        <div
          data-aos="zoom-in-up"
          className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#143321] via-[#1b432b] to-[#0c1d13] text-[#F7F3EA] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-2xl border border-black/10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute -left-8 -top-8 w-52 opacity-55"
            data-gsap="float"
            data-float-y="6"
            data-float-rot="2"
          >
            <BotanicalCornerBranch />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute left-[46%] bottom-6 w-8 rotate-12 opacity-60"
            data-gsap="float"
            data-float-y="8"
            data-float-rot="10"
          >
            <FloatingLeaf fill="#E86A2C" />
          </div>

          <div className="relative z-10 lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFAD75]">
              <Instagram className="w-3.5 h-3.5" />
              Official Brand Instagram
            </span>

            <h2 className="dj-display text-3xl sm:text-5xl font-extrabold leading-[1.05]">
              Follow{" "}
              <span className="dj-serif italic font-normal text-[#FFAD75]">
                @{instagramHandle}
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[#d8e4da] leading-relaxed max-w-lg">
              See live brand creatives, Ayurvedic product stories, packaging drops, and clinic updates published on Sarvasva Naturals’ Instagram page.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E86A2C] text-[#140800] font-bold text-sm hover:brightness-110 transition shadow-lg"
              >
                <Instagram className="w-4 h-4" />
                Visit on Instagram
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={copyHandle}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-[#F7F3EA] font-semibold text-sm hover:bg-white/15 transition"
              >
                {copiedHandle ? (
                  <>
                    <Check className="w-4 h-4 text-[#7ed499]" />
                    Copied @{instagramHandle}
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy handle
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="relative z-10 lg:col-span-6 grid grid-cols-3 gap-2.5">
            {["/images/logo.jpg", "/images/turmeric.jpg", "/images/pepper.jpg", "/images/ghee.jpg", "/images/poster.jpg", "/images/night.jpg"].map(
              (src) => (
                <a
                  key={src}
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aspect-square rounded-2xl overflow-hidden border border-white/15 group bg-[#0e2416] p-1.5 grid place-items-center"
                >
                  <img
                    src={src}
                    alt="Sarvasva Naturals Instagram creative"
                    loading="lazy"
                    className="max-w-full max-h-full w-auto h-auto rounded-lg object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </a>
              )
            )}
          </div>
        </div>
      </section>

      {/* Lightbox Modal with Prev/Next */}
      {activePiece && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePiece.title}
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close preview"
            className="fixed top-5 right-5 w-10 h-10 rounded-full bg-white/15 text-white grid place-items-center hover:bg-white/25"
          >
            <X className="w-5 h-5" />
          </button>

          {filtered.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length);
                }}
                className="fixed left-4 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 text-white grid place-items-center hover:bg-white/25"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx + 1) % filtered.length);
                }}
                className="fixed right-4 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 text-white grid place-items-center hover:bg-white/25"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full grid gap-3 justify-items-center"
          >
            <img
              src={activePiece.src}
              alt={activePiece.title}
              className="max-h-[80vh] w-auto rounded-2xl shadow-2xl"
            />
            <div className="text-center text-white space-y-0.5">
              <div className="text-sm font-bold">
                {activePiece.title}{" "}
                <span className="text-[#FFAD75] font-semibold">
                  · {activePiece.category}
                </span>
              </div>
              <div className="text-xs text-white/70">
                {activePiece.note} ({lightboxIdx + 1} / {filtered.length})
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
