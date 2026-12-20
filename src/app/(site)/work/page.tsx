import type { Metadata } from "next";
import { CobaltGlobe, VermilionArc } from "@/components/portfolio/PlayfulShapes";
import { WorkGridClient } from "@/components/portfolio/WorkGridClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPublicSiteData } from "@/lib/db";
import { buildPageMetadata, buildWorkSchema } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { settings, projects } = await getPublicSiteData();
  return buildPageMetadata({
    settings,
    title: "Design Projects & Case Studies",
    description: `Browse ${projects.length} UI/UX, product, web app, mobile app, and branding design case studies crafted by ${settings.siteName}.`,
    path: "/work",
    keywords: ["UI/UX case studies", "product design portfolio", "web app design", "mobile app UI", "branding case studies"],
  });
}

export default async function WorkPage() {
  const data = await getPublicSiteData();
  const { projects, settings } = data;
  const schema = buildWorkSchema(data);

  return (
    <>
      <JsonLd data={schema} />
      <section className="relative overflow-hidden pt-16 pb-12 text-center">
        <div
          className="hidden md:block absolute -left-8 top-4 w-36 pointer-events-none select-none"
          data-gsap="parallax"
          data-speed="40"
        >
          <VermilionArc className="w-full h-auto" />
        </div>
        <div
          className="hidden md:block absolute -right-12 top-2 w-40 pointer-events-none select-none"
          data-gsap="parallax"
          data-speed="55"
        >
          <CobaltGlobe className="w-full h-auto" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 space-y-4">
          <p
            data-gsap="hero"
            className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--dj-muted)]"
          >
            Portfolio Archive
          </p>
          <h1
            data-gsap="hero"
            className="dj-display text-[clamp(2.8rem,6.5vw,4.8rem)] font-extrabold"
          >
            All{" "}
            <span className="dj-serif italic font-normal text-[var(--dj-coral)]">
              work
            </span>
          </h1>
          <p data-gsap="hero" className="text-sm sm:text-base text-[var(--dj-muted)]">
            {projects.length} curated projects, each with a complete case study. Also on{" "}
            <a
              href={settings.behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-[var(--dj-fg)] hover:text-[var(--dj-coral)]"
            >
              Behance
            </a>
            .
          </p>
        </div>
      </section>

      <WorkGridClient projects={projects} figmaBaseUrl={settings.figmaBaseUrl} />
    </>
  );
}
