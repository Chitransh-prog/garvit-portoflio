import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/${project.slug}`}
      className="dj-card group flex flex-col overflow-hidden"
      data-gsap="stagger-item"
    >
      <div
        className="relative aspect-[16/11] p-5 grid place-items-center overflow-hidden"
        style={{
          background: `radial-gradient(circle at 75% 15%, rgba(255,255,255,0.34), transparent 55%), ${project.color}`,
        }}
      >
        <img
          src={project.cover}
          alt={`${project.name} design preview`}
          loading="lazy"
          className="max-h-full w-auto rounded-xl shadow-2xl transition-transform duration-500 ease-out group-hover:scale-[1.04] group-hover:-rotate-1"
        />
        <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-sm text-[11px] font-semibold text-white">
          {project.type}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-extrabold tracking-tight leading-snug">
            {project.name}
          </h3>
          <span className="w-8 h-8 rounded-full border border-[var(--dj-card-border)] grid place-items-center shrink-0 transition group-hover:bg-[#111111] group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-[#111111]">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
        <p className="text-sm text-[var(--dj-muted)] leading-relaxed line-clamp-2">
          {project.tagline}
        </p>
        <div className="mt-auto pt-3 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold border border-[var(--dj-card-border)] text-[var(--dj-muted)]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
