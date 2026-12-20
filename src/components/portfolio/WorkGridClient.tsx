"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/types";
import { buildFigmaUrl } from "@/lib/url";

export function WorkGridClient({
  projects,
  figmaBaseUrl,
}: {
  projects: Project[];
  figmaBaseUrl: string;
}) {
  const [activeType, setActiveType] = useState("All");

  const types = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.type)));
    return ["All", ...unique];
  }, [projects]);

  const filtered = useMemo(() => {
    if (activeType === "All") return projects;
    return projects.filter((p) => p.type === activeType);
  }, [projects, activeType]);

  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-20 space-y-10">
      {types.length > 2 && (
        <div
          className="flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Filter projects by type"
          data-aos="fade-up"
        >
          {types.map((type) => {
            const active = activeType === type;
            return (
              <button
                key={type}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveType(type)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition ${
                  active
                    ? "bg-[#111111] text-white border-[#111111] dark:bg-[#f5f3ee] dark:text-[#111111] dark:border-[#f5f3ee]"
                    : "bg-[var(--dj-bg-elev)] text-[var(--dj-muted)] border-[var(--dj-card-border)] hover:text-[var(--dj-fg)] hover:border-[var(--dj-fg)]"
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      )}

      <div className="space-y-8">
        {filtered.map((project, idx) => {
          const figmaHref = buildFigmaUrl(project.figma, figmaBaseUrl);
          const flipped = idx % 2 === 1;
          return (
            <article
              key={project.id}
              data-aos="fade-up"
              className="dj-card overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <Link
                href={`/${project.slug}`}
                className={`group lg:col-span-7 p-6 sm:p-10 grid place-items-center min-h-[280px] sm:min-h-[360px] overflow-hidden ${
                  flipped ? "lg:order-2" : ""
                }`}
                style={{
                  background: `radial-gradient(circle at 75% 15%, rgba(255,255,255,0.34), transparent 55%), ${project.color}`,
                }}
              >
                <img
                  src={project.cover}
                  alt={`${project.name} design preview`}
                  loading="lazy"
                  className="max-h-[340px] w-auto rounded-2xl shadow-2xl transition-transform duration-500 group-hover:scale-[1.04] group-hover:-rotate-1"
                />
              </Link>

              <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="px-3 py-1 rounded-full bg-[var(--dj-bg)] border border-[var(--dj-card-border)] text-xs font-bold">
                      {project.type}
                    </span>
                    <span className="dj-space text-2xl font-bold text-[var(--dj-muted)]/40">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h2 className="dj-display text-3xl sm:text-4xl font-extrabold">
                    {project.name}
                  </h2>

                  <p className="text-sm sm:text-base text-[var(--dj-muted)] leading-relaxed">
                    {project.tagline}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full text-[11px] font-semibold border border-[var(--dj-card-border)] text-[var(--dj-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-5 pt-4 border-t border-[var(--dj-line)]">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--dj-muted)]">
                        Platform
                      </div>
                      <div className="font-semibold mt-0.5">{project.platform}</div>
                    </div>
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--dj-muted)]">
                        Scope
                      </div>
                      <div className="font-semibold mt-0.5">{project.screens}</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <Link href={`/${project.slug}`} className="dj-btn-dark">
                      View case study
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                    {figmaHref && (
                      <a
                        href={figmaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="dj-btn-light"
                      >
                        Open Figma
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="dj-card p-12 text-center text-sm text-[var(--dj-muted)]">
          No projects found for this category.
        </div>
      )}
    </section>
  );
}
