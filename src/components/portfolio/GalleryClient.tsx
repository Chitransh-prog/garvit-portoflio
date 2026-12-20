"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { GalleryItem } from "@/lib/types";

export function GalleryClient({ items }: { items: GalleryItem[] }) {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <>
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-20">
        <div className="dj-masonry">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 60}
              className="dj-card group block w-full overflow-hidden text-left cursor-zoom-in"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.03]"
              />
              {(item.caption || item.category) && (
                <div className="px-4 py-3 flex items-center justify-between gap-2 border-t border-[var(--dj-line)]">
                  <span className="text-xs font-semibold truncate">
                    {item.caption || item.alt}
                  </span>
                  {item.category && (
                    <span className="px-2 py-0.5 rounded-full bg-[var(--dj-bg)] text-[10px] font-bold text-[var(--dj-muted)] shrink-0">
                      {item.category}
                    </span>
                  )}
                </div>
              )}
            </button>
          ))}
        </div>
      </section>

      {selected && (
        <div
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.alt}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm grid place-items-center p-4 cursor-zoom-out"
        >
          <button
            type="button"
            onClick={() => setSelected(null)}
            aria-label="Close preview"
            className="fixed top-5 right-5 w-10 h-10 rounded-full bg-white/15 text-white grid place-items-center hover:bg-white/25"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="grid gap-3 justify-items-center max-w-full">
            <img
              src={selected.src}
              alt={selected.alt}
              className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl"
            />
            {selected.caption && (
              <p className="text-sm text-white/90 text-center">{selected.caption}</p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
