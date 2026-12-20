"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function CarouselSection({
  title,
  eyebrow,
  children,
}: {
  title: React.ReactNode;
  eyebrow?: string;
  children: React.ReactNode;
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByItem = (dir: number) => {
    const el = trackRef.current;
    if (!el || !el.firstElementChild) return;
    const width = (el.firstElementChild as HTMLElement).offsetWidth || 380;
    el.scrollBy({ left: dir * (width + 20), behavior: "smooth" });
  };

  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8" data-aos="fade-up">
        <div className="space-y-1">
          {eyebrow && (
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--dj-muted)]">
              {eyebrow}
            </p>
          )}
          <h2 className="dj-display text-3xl sm:text-4xl font-extrabold">{title}</h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous"
            onClick={() => scrollByItem(-1)}
            className="w-10 h-10 rounded-full border border-[var(--dj-card-border)] bg-[var(--dj-bg-elev)] grid place-items-center hover:bg-[#111111] hover:text-white dark:hover:bg-white dark:hover:text-[#111111] transition"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={() => scrollByItem(1)}
            className="w-10 h-10 rounded-full border border-[var(--dj-card-border)] bg-[var(--dj-bg-elev)] grid place-items-center hover:bg-[#111111] hover:text-white dark:hover:bg-white dark:hover:text-[#111111] transition"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
      >
        {children}
      </div>
    </section>
  );
}
