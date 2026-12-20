import type { Metadata } from "next";
import { GalleryClient } from "@/components/portfolio/GalleryClient";
import { MintSplash, PinkOval } from "@/components/portfolio/PlayfulShapes";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPublicSiteData } from "@/lib/db";
import { buildGallerySchema, buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublicSiteData();
  return buildPageMetadata({
    settings,
    title: "Branding & Packaging Design Gallery",
    description: "Packaging, posters, brochures, signage, and visual identity designs crafted by Garvit Gupta.",
    path: "/gallery",
    keywords: ["packaging design gallery", "branding design Delhi", "print design", "poster design", "Sarvasva Naturals"],
  });
}

export default async function GalleryPage() {
  const data = await getPublicSiteData();
  const { gallery } = data;
  const schema = buildGallerySchema(data, gallery);

  return (
    <>
      <JsonLd data={schema} />
      <section className="relative overflow-hidden pt-16 pb-12 text-center">
        <div
          className="hidden md:block absolute -left-8 top-4 w-36 pointer-events-none select-none"
          data-gsap="parallax"
          data-speed="40"
        >
          <MintSplash className="w-full h-auto" />
        </div>
        <div
          className="hidden md:block absolute -right-10 top-2 w-40 pointer-events-none select-none"
          data-gsap="parallax"
          data-speed="55"
        >
          <PinkOval className="w-full h-auto" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 space-y-4">
          <p
            data-gsap="hero"
            className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--dj-muted)]"
          >
            Visual Playground
          </p>
          <h1
            data-gsap="hero"
            className="dj-display text-[clamp(2.8rem,6.5vw,4.8rem)] font-extrabold"
          >
            Design{" "}
            <span className="dj-serif italic font-normal text-[#F04422]">
              gallery
            </span>
          </h1>
          <p data-gsap="hero" className="text-sm sm:text-base text-[var(--dj-muted)]">
            Packaging, print collateral, signage, and visual identity explorations.
          </p>
        </div>
      </section>

      <GalleryClient items={gallery} />
    </>
  );
}
