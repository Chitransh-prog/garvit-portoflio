"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ZoomIn, X } from "lucide-react";
import type { Project } from "@/lib/types";
import { buildFigmaUrl } from "@/lib/url";
import { CarouselSection } from "./CarouselSection";
import { ProjectCard } from "./ProjectCard";

export function CaseStudyClient({
  project,
  nextProject,
  figmaBaseUrl,
}: {
  project: Project;
  nextProject: Project | null;
  figmaBaseUrl: string;
}) {
  const [stepIdx, setStepIdx] = useState(0);
  const [lightboxSrc, setLightboxSrc] = useState("");
  const progRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setStepIdx(0);
  }, [project.slug]);

  useEffect(() => {
    const onScroll = () => {
      if (!progRef.current) return;
      const denom = Math.max(1, document.body.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / denom) * 100));
      progRef.current.style.width = `${pct}%`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!lightboxSrc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxSrc("");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxSrc]);

  const activeStep = project.flow[stepIdx];
  const figmaHref = buildFigmaUrl(project.figma, figmaBaseUrl);
  const galleryImages = project.images.length > 0 ? project.images : [project.cover];

  return (
    <>
      <div className="dj-progress" ref={progRef} />

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span
              data-gsap="hero"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--dj-bg-elev)] border border-[var(--dj-card-border)] text-xs font-bold"
            >
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: project.color }}
              />
              {project.type} · Case study
            </span>

            <h1
              data-gsap="hero"
              className="dj-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-extrabold"
            >
              {project.name}
            </h1>

            <p
              data-gsap="hero"
              className="text-base sm:text-lg text-[var(--dj-muted)] leading-relaxed max-w-lg"
            >
              {project.tagline}
            </p>

            <div data-gsap="hero" className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs font-semibold border border-[var(--dj-card-border)] bg-[var(--dj-bg-elev)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {figmaHref && (
              <div data-gsap="hero" className="pt-2">
                <a
                  href={figmaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dj-btn-dark"
                >
                  View in Figma
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>

          <div className="lg:col-span-6" data-gsap="hero">
            <button
              type="button"
              onClick={() => setLightboxSrc(galleryImages[0])}
              className="group relative w-full rounded-[28px] p-6 sm:p-10 grid place-items-center overflow-hidden border border-black/10 shadow-2xl cursor-zoom-in transition-transform duration-300 hover:scale-[1.015]"
              style={{
                background: `radial-gradient(circle at 75% 15%, rgba(255,255,255,0.34), transparent 55%), ${project.color}`,
              }}
              aria-label="Enlarge main design"
            >
              <img
                src={project.cover}
                alt={`${project.name} main design`}
                className="max-h-[400px] w-auto rounded-2xl shadow-2xl"
              />
              <span className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-black/60 text-white text-xs font-semibold inline-flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition">
                <ZoomIn className="w-3.5 h-3.5" /> Zoom
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-6">
        <div
          data-aos="fade-up"
          className="dj-card grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[var(--dj-line)]"
        >
          {[
            ["Platform", project.platform],
            ["Scope", project.screens],
            ["Tool", project.tool || "Figma"],
            ["Type", project.type],
          ].map(([label, value]) => (
            <div className="p-5 sm:p-6" key={label}>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--dj-muted)]">
                {label}
              </div>
              <div className="text-base font-extrabold mt-1">{value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
        <h2 className="dj-display text-3xl sm:text-5xl font-extrabold mb-8" data-aos="fade-up">
          The{" "}
          <span className="dj-serif italic font-normal text-[var(--dj-coral)]">
            story
          </span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5" data-gsap="stagger-group">
          <div className="dj-card p-7 space-y-2.5" data-gsap="stagger-item">
            <span className="inline-block w-3 h-3 rounded-full bg-[#F04422]" />
            <h3 className="text-lg font-extrabold">Goal</h3>
            <p className="text-sm text-[var(--dj-muted)] leading-relaxed">
              {project.challenge}
            </p>
          </div>
          <div className="dj-card p-7 space-y-2.5" data-gsap="stagger-item">
            <span className="inline-block w-3 h-3 rounded-full bg-[#3B82F6]" />
            <h3 className="text-lg font-extrabold">Approach</h3>
            <p className="text-sm text-[var(--dj-muted)] leading-relaxed">
              {project.approach}
            </p>
          </div>
          <div className="dj-card p-7 space-y-2.5" data-gsap="stagger-item">
            <span className="inline-block w-3 h-3 rounded-full bg-[#2ED5B4]" />
            <h3 className="text-lg font-extrabold">What’s inside</h3>
            <p className="text-sm text-[var(--dj-muted)] leading-relaxed">
              {project.flow.length > 0
                ? project.flow.map((f) => f.t).join(", ")
                : project.tags.join(", ")}
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Flow Walkthrough */}
      {project.flow.length > 0 && activeStep && (
        <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
          <h2 className="dj-display text-3xl sm:text-5xl font-extrabold mb-8" data-aos="fade-up">
            Walk through the{" "}
            <span className="dj-serif italic font-normal text-[#3B82F6]">
              flow
            </span>
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" data-aos="fade-up">
            <div className="lg:col-span-5 flex flex-col gap-2.5" role="tablist">
              {project.flow.map((step, idx) => {
                const active = idx === stepIdx;
                return (
                  <button
                    key={`${step.t}-${idx}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setStepIdx(idx)}
                    className={`flex items-center gap-3.5 text-left px-5 py-3.5 rounded-2xl border transition ${
                      active
                        ? "bg-[#111111] text-white border-[#111111] dark:bg-[#f5f3ee] dark:text-[#111111] dark:border-[#f5f3ee] shadow-lg"
                        : "bg-[var(--dj-bg-elev)] border-[var(--dj-card-border)] hover:border-[var(--dj-fg)]"
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-full text-xs font-extrabold grid place-items-center shrink-0 ${
                        active
                          ? "bg-[#F04422] text-white"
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

            <div className="lg:col-span-7 dj-card p-8 sm:p-12 flex flex-col justify-center min-h-[260px]">
              <span className="dj-space text-6xl font-bold text-[#F04422] leading-none">
                {String(stepIdx + 1).padStart(2, "0")}
              </span>
              <h3 className="dj-display text-3xl font-extrabold mt-4">
                {activeStep.t}
              </h3>
              <p className="text-base text-[var(--dj-muted)] leading-relaxed mt-3 max-w-xl">
                {activeStep.d}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Details */}
      {project.details.length > 0 && (
        <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
          <h2 className="dj-display text-3xl sm:text-5xl font-extrabold mb-8" data-aos="fade-up">
            Design{" "}
            <span className="dj-serif italic font-normal text-[#FF8CE0]">
              details
            </span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" data-gsap="stagger-group">
            {project.details.map((detail, i) => (
              <div
                key={`${detail}-${i}`}
                data-gsap="stagger-item"
                className="dj-card p-6 min-h-[120px] flex items-center"
              >
                <h3 className="text-base font-bold leading-snug">{detail}</h3>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Gallery Carousel */}
      <CarouselSection eyebrow="Screens & Artwork" title="Gallery">
        {galleryImages.map((src, i) => (
          <button
            key={`${src}-${i}`}
            type="button"
            onClick={() => setLightboxSrc(src)}
            className="shrink-0 snap-center rounded-2xl overflow-hidden border border-[var(--dj-card-border)] bg-[var(--dj-bg-elev)] shadow-md cursor-zoom-in transition-transform hover:scale-[1.02]"
          >
            <img
              src={src}
              alt={`${project.name} screen ${i + 1}`}
              loading="lazy"
              className="h-[340px] sm:h-[420px] w-auto max-w-[85vw] object-contain"
            />
          </button>
        ))}
      </CarouselSection>

      {/* Next Project */}
      {nextProject && (
        <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
          <h2 className="dj-display text-3xl sm:text-4xl font-extrabold mb-6" data-aos="fade-up">
            Next project
          </h2>
          <div className="max-w-md" data-aos="fade-up">
            <ProjectCard project={nextProject} />
          </div>
        </section>
      )}

      {/* Lightbox */}
      {lightboxSrc && (
        <div
          onClick={() => setLightboxSrc("")}
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm grid place-items-center p-4 cursor-zoom-out"
        >
          <button
            type="button"
            onClick={() => setLightboxSrc("")}
            aria-label="Close preview"
            className="fixed top-5 right-5 w-10 h-10 rounded-full bg-white/15 text-white grid place-items-center hover:bg-white/25"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxSrc}
            alt={project.name}
            className="max-w-full max-h-[90vh] rounded-2xl shadow-2xl"
          />
        </div>
      )}
    </>
  );
}
