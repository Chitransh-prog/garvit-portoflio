import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, Download, Layers, Palette, Rocket } from "lucide-react";
import { BotanicalBackdrop } from "@/components/portfolio/BotanicalVectors";
import { HeroPortraitCollage } from "@/components/portfolio/HeroPortraitCollage";
import {
  BlobBadge,
  CobaltGlobe,
  CoralRibbon,
  LatestSticker,
  MintSplash,
  PinkOval,
  SunMintHalf,
  VermilionArc,
} from "@/components/portfolio/PlayfulShapes";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { Typewriter } from "@/components/portfolio/Typewriter";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPublicSiteData } from "@/lib/db";
import { buildHomeSchema, buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublicSiteData();
  return buildPageMetadata({
    settings,
    title: settings.metaTitle,
    description: settings.metaDescription,
    path: "/",
    type: "profile",
    keywords: [
      "Garvit Gupta",
      "UI/UX designer New Delhi",
      "Product designer India",
      "Branding and packaging designer",
      "Mobile app design portfolio",
      "Figma UI designer",
    ],
  });
}

const STEP_ICONS = [Compass, Layers, Palette, Rocket];

export default async function HomePage() {
  const data = await getPublicSiteData();
  const { settings, projects, processSteps, testimonials } = data;
  const schema = buildHomeSchema(data);

  const featured = projects.filter((p) => p.featured);
  const selectedWork = featured.length > 0 ? featured : projects.slice(0, 3);
  const showcaseProjects = [...projects, ...projects];
  const marqueeList = [
    ...settings.marqueeItems,
    ...settings.marqueeItems,
    ...settings.marqueeItems,
    ...settings.marqueeItems,
  ];

  const primaryQuote = testimonials[0];
  const secondaryQuote = testimonials[1];
  const extraQuotes = testimonials.slice(2);

  return (
    <>
      <JsonLd data={schema} />
      {/* 1. HERO SECTION — Centered Monumental Grotesk + Floating Risograph Shapes + Editorial Portrait Collage */}
      <section className="relative overflow-hidden pt-16 sm:pt-24 pb-10 sm:pb-16">
        {/* Left floating coral ribbed arc + dot cluster */}
        <div
          className="hidden sm:block absolute -left-8 lg:left-0 top-10 w-36 lg:w-48 pointer-events-none select-none z-0"
          data-gsap="parallax"
          data-speed="55"
        >
          <div data-gsap="float" data-float-y="14" data-float-rot="4">
            <VermilionArc className="w-full h-auto" />
          </div>
        </div>

        {/* Right floating cobalt scribbled globe (tucked cleanly in upper corner above portrait collage) */}
        <div
          className="hidden sm:block absolute -right-14 lg:-right-12 -top-2 w-36 lg:w-44 pointer-events-none select-none z-0 opacity-95"
          data-gsap="parallax"
          data-speed="45"
        >
          <div data-gsap="float" data-float-y="12" data-float-rot="5">
            <CobaltGlobe className="w-full h-auto" />
          </div>
        </div>

        {/* Highlighted Right-Side Editorial Portrait Collage */}
        <div
          className="hidden lg:block absolute right-4 xl:right-12 bottom-4 w-[245px] xl:w-[300px] z-10 pointer-events-none"
          data-gsap="hero"
        >
          <div data-gsap="float" data-float-y="8" data-float-rot="1.5">
            <HeroPortraitCollage
              src={settings.avatar}
              alt={settings.siteName}
              className="w-full"
            />
          </div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center flex flex-col items-center">
          {/* Small playful intro pill */}
          <div
            data-gsap="hero"
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[var(--dj-bg-elev)] border border-[var(--dj-card-border)] shadow-sm text-xs font-semibold mb-7"
          >
            <img
              src={settings.avatar}
              alt={settings.siteName}
              className="w-5 h-5 rounded-full object-cover object-top"
            />
            <span className="text-[var(--dj-muted)]">{settings.heroGreeting}</span>
            <span className="font-bold text-[var(--dj-fg)]">{settings.siteName}</span>
          </div>

          <h1
            data-gsap="hero"
            className="dj-display text-[clamp(3rem,8vw,5.6rem)] font-extrabold tracking-[-0.048em] leading-[0.98]"
          >
            {settings.heroLine1 || "Digital design"}
            <br />
            <span className="inline-block">
              {settings.heroLine2 || "with a"}{" "}
              <span className="dj-serif italic font-normal text-[1.12em] tracking-[-0.02em]">
                {settings.heroAccentWord || "twist."}
              </span>
            </span>
          </h1>

          <p
            data-gsap="hero"
            className="mt-5 text-base sm:text-lg text-[var(--dj-muted)] max-w-xl leading-relaxed"
          >
            {settings.heroSubtitle}{" "}
            <span className="font-semibold text-[var(--dj-fg)]">
              <Typewriter words={settings.heroRoles} />
            </span>
          </p>

          <div
            data-gsap="hero"
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Link href="/work" className="dj-btn-dark">
              {settings.heroPrimaryCta}
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href={settings.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="dj-btn-light"
            >
              {settings.heroSecondaryCta}
            </a>
            <a
              href={settings.resumeUrl || "/api/resume"}
              download="Garvit-Gupta-Resume.pdf"
              className="dj-btn-light"
            >
              <Download className="w-4 h-4" />
              Resume
            </a>
          </div>

          <div
            data-gsap="hero"
            className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[var(--dj-muted)]"
          >
            <span className="dj-pulse-dot" />
            {settings.availabilityText || "Available now"} · {settings.aboutLocation}
          </div>

          {/* Mobile / tablet portrait collage neatly centered below buttons */}
          <div className="lg:hidden mt-10 w-[235px] sm:w-[270px]" data-gsap="hero">
            <HeroPortraitCollage
              src={settings.avatar}
              alt={settings.siteName}
              className="w-full"
            />
          </div>
        </div>
      </section>

      {/* 2. SIGNATURE BLACK PILL MARQUEE */}
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pb-6" data-aos="fade-up">
        <div className="dj-marquee-pill">
          <div className="dj-marquee-track" aria-label="Expertise">
            {marqueeList.map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="flex items-center gap-9 whitespace-nowrap text-sm sm:text-base font-bold tracking-tight"
              >
                <span>{item}</span>
                <span className="text-[#FACC15] text-xs">●</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 3. EDGE-TO-EDGE DRIFTING SHOWCASE STRIP + "LATEST PROJECTS" STICKER */}
      <section className="relative pt-10 pb-16 overflow-hidden">
        <div
          className="hidden sm:block absolute left-[18%] lg:left-[24%] top-2 z-20 pointer-events-none"
          data-gsap="sticker"
        >
          <LatestSticker label={settings.stickerLabel || "Latest projects"} />
        </div>

        <div className="dj-showcase-rail">
          <div className="dj-showcase-track">
            {showcaseProjects.map((project, idx) => (
              <Link
                key={`${project.id}-${idx}`}
                href={`/${project.slug}`}
                className="group relative w-[270px] sm:w-[320px] aspect-[4/4.6] rounded-[24px] overflow-hidden border border-[var(--dj-card-border)] bg-[var(--dj-bg-elev)] shadow-[var(--dj-shadow)] shrink-0 flex flex-col transition-transform duration-300 hover:-translate-y-2"
              >
                <div
                  className="flex-1 p-5 grid place-items-center overflow-hidden"
                  style={{
                    background: `radial-gradient(circle at 70% 10%, rgba(255,255,255,0.32), transparent 55%), ${project.color}`,
                  }}
                >
                  <img
                    src={project.cover}
                    alt={`${project.name} preview`}
                    loading="lazy"
                    className="max-h-full w-auto rounded-xl shadow-2xl transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-1"
                  />
                </div>
                <div className="px-4 py-3.5 bg-[var(--dj-bg-elev)] flex items-center justify-between gap-2 border-t border-[var(--dj-line)]">
                  <div className="min-w-0">
                    <div className="text-sm font-extrabold truncate">{project.name}</div>
                    <div className="text-[11px] font-medium text-[var(--dj-muted)] truncate">
                      {project.type}
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-[var(--dj-muted)] group-hover:text-[var(--dj-fg)] transition" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. VALUE PROP / "HOW I WORK" — Centered Statement + Blob Icon Steps */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div
          className="hidden md:block absolute -left-8 top-8 w-36 lg:w-44 pointer-events-none select-none"
          data-gsap="parallax"
          data-speed="45"
        >
          <div data-gsap="float" data-float-y="12" data-float-rot="4">
            <MintSplash className="w-full h-auto" />
          </div>
        </div>

        <div
          className="hidden md:block absolute -right-10 top-6 w-40 lg:w-52 pointer-events-none select-none"
          data-gsap="parallax"
          data-speed="60"
        >
          <div data-gsap="float" data-float-y="14" data-float-rot="5">
            <PinkOval className="w-full h-auto" />
          </div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <h2
            data-aos="fade-up"
            className="dj-display text-[clamp(2.3rem,5.4vw,4rem)] font-extrabold tracking-[-0.045em] leading-[1.04]"
          >
            {settings.processHeadingLine1 || "We didn’t reinvent the"}
            <br />
            {settings.processHeadingLine2 || "wheel."}{" "}
            <span className="dj-serif italic font-normal text-[1.08em]">
              {settings.processAccent || "Just design."}
            </span>
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="80"
            className="mt-4 text-sm sm:text-base text-[var(--dj-muted)] max-w-md mx-auto leading-relaxed"
          >
            {settings.processSubtitle ||
              "Simple layouts, clear words, and screens people understand on the very first tap."}
          </p>

          <div
            className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            data-gsap="stagger-group"
          >
            {processSteps.map((step, idx) => {
              const Icon = STEP_ICONS[idx % STEP_ICONS.length];
              return (
                <div
                  key={step.id}
                  data-gsap="stagger-item"
                  className="flex flex-col items-center text-center space-y-4 px-3"
                >
                  <BlobBadge variant={(idx % 4) as 0 | 1 | 2 | 3}>
                    <Icon className="w-7 h-7 stroke-[2.2]" />
                  </BlobBadge>
                  <h3 className="text-base font-extrabold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--dj-muted)] leading-relaxed max-w-[220px]">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. SELECTED WORK GRID */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10" data-aos="fade-up">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--dj-muted)] mb-2">
              {settings.selectedWorkEyebrow || "Curated Case Studies"}
            </p>
            <h2 className="dj-display text-3xl sm:text-5xl font-extrabold">
              {settings.selectedWorkHeading || "Selected"}{" "}
              <span className="dj-serif italic font-normal text-[var(--dj-coral)]">
                {settings.selectedWorkAccent || "work"}
              </span>
            </h2>
          </div>
          <Link href="/work" className="dj-btn-dark">
            View all {projects.length} projects
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          data-gsap="stagger-group"
        >
          {selectedWork.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* 6. FEATURED BRAND EDITORIAL SHOWCASE */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-10">
        <div
          data-aos="zoom-in-up"
          className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#143321] via-[#183d27] to-[#0c1f14] text-white border border-black/10 p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-2xl"
        >
          <BotanicalBackdrop />

          <div className="lg:col-span-5 space-y-5 relative z-10">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFAD75]">
              {settings.featuredBrandEyebrow}
            </span>
            <h2 className="dj-display text-4xl sm:text-5xl font-extrabold">
              {settings.featuredBrandTitle}{" "}
              <span className="dj-serif italic font-normal text-[#FFAD75]">
                {settings.featuredBrandAccent}
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#d8e4da] leading-relaxed">
              {settings.featuredBrandDescription}
            </p>
            <div className="pt-2">
              <Link
                href={`/${settings.featuredBrandSlug}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-[#111111] font-bold text-sm hover:-translate-y-0.5 transition shadow-lg"
              >
                {settings.featuredBrandCta}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="relative z-10 lg:col-span-7 flex items-center justify-center min-h-[280px] sm:min-h-[340px]">
            {settings.featuredBrandImages.slice(0, 3).map((img, i) => {
              const isLogo = i === 1 || img.src.includes("logo");
              return (
                <div
                  key={`${img.src}-${i}`}
                  className={`w-[38%] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-2 border-[#EAD9B7]/30 transition-transform duration-500 hover:scale-110 hover:rotate-0 hover:z-30 -mx-[4%] ${
                    isLogo ? "bg-[#1a3320] p-2" : ""
                  } ${
                    i === 0
                      ? "-rotate-[9deg]"
                      : i === 1
                      ? "z-20 scale-105"
                      : "rotate-[9deg]"
                  }`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className={`w-full h-full ${isLogo ? "object-contain rounded-xl" : "object-cover"}`}
                    loading="lazy"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. CENTERED MONUMENTAL TESTIMONIALS — "They said it best" */}
      {primaryQuote && (
        <section className="relative overflow-hidden py-24 sm:py-32">
          <div
            className="hidden md:block absolute -left-8 bottom-12 w-40 lg:w-52 pointer-events-none select-none"
            data-gsap="parallax"
            data-speed="45"
          >
            <div data-gsap="float" data-float-y="12" data-float-rot="4">
              <SunMintHalf className="w-full h-auto" />
            </div>
          </div>

          <div
            className="hidden md:block absolute -right-10 bottom-10 w-44 lg:w-56 pointer-events-none select-none"
            data-gsap="parallax"
            data-speed="55"
          >
            <div data-gsap="float" data-float-y="16" data-float-rot="5">
              <CoralRibbon className="w-full h-auto" />
            </div>
          </div>

          <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 text-center flex flex-col items-center">
            <p
              data-aos="fade-up"
              className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--dj-muted)] mb-5"
            >
              {settings.testimonialsEyebrow || "They said it best"}
            </p>

            <blockquote
              data-aos="fade-up"
              data-aos-delay="80"
              className="dj-display text-3xl sm:text-5xl font-extrabold tracking-[-0.04em] leading-[1.12]"
            >
              “{primaryQuote.quote}”
            </blockquote>
            <div
              data-aos="fade-up"
              data-aos-delay="120"
              className="mt-6 flex items-center gap-3"
            >
              <span className="w-9 h-9 rounded-full bg-[#3B82F6] text-white text-sm font-extrabold grid place-items-center">
                {primaryQuote.author.charAt(0)}
              </span>
              <div className="text-left">
                <div className="text-sm font-bold">{primaryQuote.author}</div>
                <div className="text-xs text-[var(--dj-muted)]">{primaryQuote.role}</div>
              </div>
            </div>

            {secondaryQuote && (
              <>
                <svg
                  viewBox="0 0 12 110"
                  className="w-3 h-24 my-10 text-[var(--dj-fg)]"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    data-gsap="line-draw"
                    d="M6 2C4 34 8 68 5 108"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>

                <blockquote
                  data-aos="fade-up"
                  className="dj-display text-2xl sm:text-4xl font-extrabold tracking-[-0.04em] leading-[1.15]"
                >
                  “{secondaryQuote.quote}”
                </blockquote>
                <div
                  data-aos="fade-up"
                  data-aos-delay="80"
                  className="mt-5 flex items-center gap-3"
                >
                  <span className="w-9 h-9 rounded-full bg-[#F04422] text-white text-sm font-extrabold grid place-items-center">
                    {secondaryQuote.author.charAt(0)}
                  </span>
                  <div className="text-left">
                    <div className="text-sm font-bold">{secondaryQuote.author}</div>
                    <div className="text-xs text-[var(--dj-muted)]">{secondaryQuote.role}</div>
                  </div>
                </div>
              </>
            )}

            {extraQuotes.length > 0 && (
              <div
                className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-5 w-full text-left"
                data-gsap="stagger-group"
              >
                {extraQuotes.map((t) => (
                  <figure
                    key={t.id}
                    data-gsap="stagger-item"
                    className="dj-card p-6 flex flex-col justify-between gap-4"
                  >
                    <p className="text-sm sm:text-base font-semibold leading-relaxed">
                      “{t.quote}”
                    </p>
                    <figcaption className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-[#2ED5B4] text-[#111111] text-xs font-extrabold grid place-items-center">
                        {t.author.charAt(0)}
                      </span>
                      <div>
                        <div className="text-xs font-bold">{t.author}</div>
                        <div className="text-[11px] text-[var(--dj-muted)]">{t.role}</div>
                      </div>
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}
