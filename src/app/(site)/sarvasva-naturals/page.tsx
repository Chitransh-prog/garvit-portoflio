import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ExternalLink, Instagram, Leaf, MapPin, Package, Sparkles } from "lucide-react";
import { BotanicalBackdrop } from "@/components/portfolio/BotanicalVectors";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import {
  SarvasvaShowcaseClient,
  type SarvasvaPiece,
} from "@/components/portfolio/SarvasvaShowcaseClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPublicSiteData } from "@/lib/db";
import { buildCaseStudySchema, buildPageMetadata } from "@/lib/seo";
import { buildFigmaUrl } from "@/lib/url";

export const dynamic = "force-dynamic";

const SARVASVA_INSTAGRAM_URL =
  "https://www.instagram.com/sarvasva_naturals?dmpr=cTIyc2lxcm84dXUx";
const SARVASVA_HANDLE = "sarvasva_naturals";

const PIECES: SarvasvaPiece[] = [
  {
    src: "/images/logo.jpg",
    title: "Primary Logo & Wordmark",
    category: "Identity",
    note: "Botanical green, cream, and leaf-orange serif wordmark",
    layout: "landscape",
  },
  {
    src: "/images/brochure.jpg",
    title: "Tri-Fold Brand Brochure",
    category: "Clinic Print",
    note: "Structured product & therapy information for walk-in patients",
    layout: "landscape",
  },
  {
    src: "/images/turmeric.jpg",
    title: "Turmeric Pouch Packaging",
    category: "Packaging",
    note: "Farm-direct spice pouch layout & ingredient hierarchy",
    layout: "portrait",
  },
  {
    src: "/images/pepper.jpg",
    title: "Black Pepper Pouch Packaging",
    category: "Packaging",
    note: "Consistent retail shelf family across spice SKUs",
    layout: "portrait",
  },
  {
    src: "/images/poster.jpg",
    title: "Clinic Promotional Poster",
    category: "Clinic Print",
    note: "Print artwork designed for Ayurveda clinic displays",
    layout: "portrait",
  },
  {
    src: "/images/ghee.jpg",
    title: "A2 Ghee Jar Label",
    category: "Packaging",
    note: "Full wrap-around jar label balancing purity cues & typography",
    layout: "panoramic",
  },
  {
    src: "/images/hoarding.jpg",
    title: "Outdoor Street Hoarding",
    category: "Outdoor Signage",
    note: "High-contrast panoramic billboard for street visibility",
    layout: "panoramic",
  },
  {
    src: "/images/banner.jpg",
    title: "Storefront Outdoor Banner",
    category: "Outdoor Signage",
    note: "Clean exterior fascia banner uniting retail & clinic presence",
    layout: "panoramic",
  },
  {
    src: "/images/standee.jpg",
    title: "Roll-Up Clinic Standee",
    category: "Clinic Print",
    note: "Tall vertical signage readable from across the clinic",
    layout: "tall",
  },
  {
    src: "/images/night.jpg",
    title: "Illuminated Night Signboard",
    category: "Outdoor Signage",
    note: "Backlit signage captured for evening legibility",
    layout: "tall",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  const { settings, projects } = await getPublicSiteData();
  const project = projects.find((p) => p.slug === "sarvasva-naturals");
  return buildPageMetadata({
    settings,
    title: "Sarvasva Naturals — Complete Branding, Packaging & Print Case Study",
    description:
      "Dedicated brand showcase for Sarvasva Naturals (New Delhi): logo, Ayurveda spice & ghee packaging, clinic brochures, standees, street hoardings, and Instagram creatives.",
    path: "/sarvasva-naturals",
    image: project?.cover || "/images/sarvasva-naturals.jpg",
    type: "article",
    keywords: [
      "Sarvasva Naturals",
      "sarvasva_naturals",
      "Ayurveda branding Delhi",
      "packaging design case study",
      "spice pouch design",
      "clinic branding",
      "outdoor signage design",
      settings.siteName,
    ],
  });
}

export default async function SarvasvaNaturalsPage() {
  const data = await getPublicSiteData();
  const { projects, settings } = data;

  const projectIdx = projects.findIndex((p) => p.slug === "sarvasva-naturals");
  const project = projectIdx >= 0 ? projects[projectIdx] : null;
  const nextProject =
    projects.length > 1
      ? projects[((projectIdx >= 0 ? projectIdx : 0) + 1) % projects.length]
      : null;

  const figmaHref = project ? buildFigmaUrl(project.figma, settings.figmaBaseUrl) : "";

  const flowSteps =
    project && project.flow.length > 0
      ? project.flow
      : [
          { t: "Identity", d: "Logo, wordmark and a green, cream and orange palette." },
          { t: "Packaging", d: "Pouches and labels for spices, turmeric and ghee." },
          { t: "Clinic print", d: "Brochure, poster and standee for the Delhi clinic." },
          { t: "Signage", d: "Hoarding and illuminated signboard on the street." },
        ];

  const schema = project ? buildCaseStudySchema(data, project) : null;

  return (
    <>
      {schema && <JsonLd data={schema} />}

      {/* Back Link */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-8">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--dj-muted)] hover:text-[var(--dj-fg)] transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          All projects
        </Link>
      </div>

      {/* Flagship Botanical Hero */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-6 pb-10">
        <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-[#143321] via-[#1b432b] to-[#0b1b12] text-[#F7F3EA] p-8 sm:p-12 lg:p-16 shadow-2xl border border-black/10">
          <BotanicalBackdrop />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5" data-gsap="hero">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E86A2C] text-[#140800] text-[11px] font-extrabold uppercase tracking-[0.12em]">
                  <Leaf className="w-3.5 h-3.5" />
                  Flagship Brand Showcase
                </span>
                <a
                  href={SARVASVA_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-[#F7F3EA] hover:bg-white/20 transition"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#FFAD75]" />
                  @{SARVASVA_HANDLE}
                </a>
              </div>

              <h1
                data-gsap="hero"
                className="dj-display text-[clamp(2.8rem,6vw,5rem)] font-extrabold leading-[0.98]"
              >
                Sarvasva{" "}
                <span className="dj-serif italic font-normal text-[#FFAD75]">
                  Naturals
                </span>
              </h1>

              <p
                data-gsap="hero"
                className="text-base sm:text-lg text-[#d8e4da] leading-relaxed max-w-lg"
              >
                {project?.tagline ||
                  "Identity, packaging, clinic print, and outdoor signage for an Ayurveda and wellness brand in New Delhi — unified in one timeless visual language."}
              </p>

              <div data-gsap="hero" className="flex flex-wrap gap-2">
                {(project?.tags || ["Branding", "Packaging", "Print", "Signage"]).map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 border border-white/15 text-[#F7F3EA]"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>

              <div data-gsap="hero" className="pt-2 flex flex-wrap gap-3">
                <a
                  href={SARVASVA_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E86A2C] text-[#140800] font-bold text-sm hover:brightness-110 transition shadow-lg"
                >
                  <Instagram className="w-4 h-4" />
                  Follow on Instagram
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                {figmaHref && (
                  <a
                    href={figmaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-[#F7F3EA] font-semibold text-sm hover:bg-white/20 transition"
                  >
                    View in Figma
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            {/* Fanned 3-card real packaging & logo composition */}
            <div className="lg:col-span-6 flex items-center justify-center min-h-[300px] sm:min-h-[380px]" data-gsap="hero">
              <div className="flex items-center justify-center w-full max-w-md">
                <div className="w-[38%] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-2 border-[#F7F3EA]/25 -rotate-[10deg] -mr-[6%] transition-transform duration-500 hover:scale-110 hover:rotate-0 hover:z-30">
                  <img
                    src="/images/turmeric.jpg"
                    alt="Sarvasva Naturals Turmeric Pouch"
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-[42%] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-2 border-[#EAD9B7]/45 bg-[#1a3320] p-2 z-20 scale-105 transition-transform duration-500 hover:scale-115">
                  <img
                    src="/images/logo.jpg"
                    alt="Sarvasva Naturals Logo Wordmark"
                    fetchPriority="high"
                    className="w-full h-full object-contain rounded-xl"
                  />
                </div>
                <div className="w-[38%] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-2 border-[#F7F3EA]/25 rotate-[10deg] -ml-[6%] transition-transform duration-500 hover:scale-110 hover:rotate-0 hover:z-30">
                  <img
                    src="/images/pepper.jpg"
                    alt="Sarvasva Naturals Black Pepper Pouch"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-4">
        <div
          data-aos="fade-up"
          className="dj-card grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[var(--dj-line)]"
        >
          {[
            { icon: Package, label: "Deliverables", value: project?.screens || "10+ pieces" },
            { icon: Sparkles, label: "Touchpoints", value: "Identity · Print · Signage" },
            { icon: MapPin, label: "Presence", value: "New Delhi Clinic & Retail" },
            { icon: Instagram, label: "Social", value: `@${SARVASVA_HANDLE}` },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="p-5 sm:p-6 flex items-start gap-3">
                <span className="w-9 h-9 rounded-xl bg-[#143321] text-[#FFAD75] grid place-items-center shrink-0">
                  <Icon className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--dj-muted)]">
                    {stat.label}
                  </div>
                  <div className="text-sm sm:text-base font-extrabold mt-0.5">
                    {stat.value}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Brief / Goal / Approach */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
        <h2 className="dj-display text-3xl sm:text-5xl font-extrabold mb-8" data-aos="fade-up">
          The{" "}
          <span className="dj-serif italic font-normal text-[#E86A2C]">
            story
          </span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5" data-gsap="stagger-group">
          <div className="dj-card p-7 space-y-2.5" data-gsap="stagger-item">
            <span className="inline-block w-3 h-3 rounded-full bg-[#143321]" />
            <h3 className="text-lg font-extrabold">The Challenge</h3>
            <p className="text-sm text-[var(--dj-muted)] leading-relaxed">
              {project?.challenge ||
                "One brand had to work on a small pouch, a printed brochure and a large street hoarding."}
            </p>
          </div>
          <div className="dj-card p-7 space-y-2.5" data-gsap="stagger-item">
            <span className="inline-block w-3 h-3 rounded-full bg-[#E86A2C]" />
            <h3 className="text-lg font-extrabold">The Approach</h3>
            <p className="text-sm text-[var(--dj-muted)] leading-relaxed">
              {project?.approach ||
                "A deep green, cream and leaf orange palette with a serif wordmark, repeated across every touchpoint."}
            </p>
          </div>
          <div className="dj-card p-7 space-y-2.5" data-gsap="stagger-item">
            <span className="inline-block w-3 h-3 rounded-full bg-[#2ED5B4]" />
            <h3 className="text-lg font-extrabold">Role &amp; Ongoing Work</h3>
            <p className="text-sm text-[var(--dj-muted)] leading-relaxed">
              Branding, packaging, print collateral, outdoor signage, and ongoing Facebook &amp; Instagram creatives since January 2026.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Color System, Rollout Flow, Filterable Gallery, Instagram Spotlight & Lightbox */}
      <SarvasvaShowcaseClient
        pieces={PIECES}
        flowSteps={flowSteps}
        instagramUrl={SARVASVA_INSTAGRAM_URL}
        instagramHandle={SARVASVA_HANDLE}
      />

      {/* Next Project */}
      {nextProject && (
        <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6" data-aos="fade-up">
            <h2 className="dj-display text-3xl sm:text-4xl font-extrabold">
              Next project
            </h2>
            <Link href="/work" className="dj-btn-light">
              View all work
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="max-w-md" data-aos="fade-up">
            <ProjectCard project={nextProject} />
          </div>
        </section>
      )}
    </>
  );
}
