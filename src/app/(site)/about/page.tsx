import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, Download, ExternalLink, Layers, Palette, Rocket } from "lucide-react";
import {
  BlobBadge,
  CobaltGlobe,
  CoralRibbon,
  SunMintHalf,
} from "@/components/portfolio/PlayfulShapes";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPublicSiteData } from "@/lib/db";
import { buildAboutSchema, buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublicSiteData();
  return buildPageMetadata({
    settings,
    title: "About Garvit Gupta — UI/UX & Product Designer",
    description: `Learn about ${settings.siteName}, a UI/UX, product, and graphic designer in ${settings.aboutLocation}. Experience, education, skills, and design process.`,
    path: "/about",
    image: settings.avatar,
    type: "profile",
    keywords: ["about Garvit Gupta", "UI/UX designer New Delhi", "graphic designer India", "Figma designer"],
  });
}

const STEP_ICONS = [Compass, Layers, Palette, Rocket];

export default async function AboutPage() {
  const data = await getPublicSiteData();
  const { settings, experience, education, skills, processSteps, services, tools } = data;
  const schema = buildAboutSchema(data);

  return (
    <>
      <JsonLd data={schema} />
      {/* Hero */}
      <section className="relative overflow-hidden pt-16 pb-16">
        <div
          className="hidden lg:block absolute -right-14 top-8 w-52 pointer-events-none select-none"
          data-gsap="parallax"
          data-speed="55"
        >
          <CobaltGlobe className="w-full h-auto" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="md:col-span-5" data-gsap="hero">
            <div className="relative mx-auto max-w-sm aspect-[4/5] rounded-[32px] overflow-hidden border border-[var(--dj-card-border)] shadow-2xl bg-gradient-to-br from-[#F04422] via-[#FF8CE0] to-[#3B82F6] -rotate-2 hover:rotate-0 transition-transform duration-500">
              <img
                src={settings.avatar}
                alt={settings.siteName}
                className="w-full h-full object-cover object-bottom"
              />
            </div>
          </div>

          <div className="md:col-span-7 space-y-5">
            <span
              data-gsap="hero"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--dj-bg-elev)] border border-[var(--dj-card-border)] text-xs font-bold"
            >
              <span className="dj-pulse-dot" />
              {settings.aboutLocation}
            </span>

            <h1
              data-gsap="hero"
              className="dj-display text-[clamp(2.8rem,6.5vw,5rem)] font-extrabold"
            >
              {settings.aboutHeadline}{" "}
              <span className="dj-serif italic font-normal text-[#F04422]">
                {settings.aboutAccent}
              </span>
            </h1>

            <h2
              data-gsap="hero"
              className="text-xl font-bold tracking-tight"
            >
              {settings.aboutSubtitle}
            </h2>

            <p
              data-gsap="hero"
              className="text-base text-[var(--dj-muted)] leading-relaxed max-w-xl"
            >
              {settings.aboutDescription}
            </p>

            <div data-gsap="hero" className="pt-2 flex flex-wrap gap-3">
              <Link href="/contact" className="dj-btn-dark">
                Work with me
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href={settings.resumeUrl || "/api/resume"}
                download="Garvit-Gupta-Resume.pdf"
                className="dj-btn-light"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
              <a
                href="/api/resume?preview=1"
                target="_blank"
                rel="noopener noreferrer"
                className="dj-btn-light"
              >
                <ExternalLink className="w-4 h-4" />
                Preview PDF
              </a>
              <a
                href={settings.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="dj-btn-light"
              >
                Behance
              </a>
            </div>
            {settings.address && (
              <p data-gsap="hero" className="text-xs font-medium text-[var(--dj-muted)] pt-1">
                {settings.address}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Experience & Education */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h2 className="dj-display text-3xl sm:text-4xl font-extrabold mb-6" data-aos="fade-up">
            Experience
          </h2>
          <div className="space-y-4">
            {experience.map((item) => (
              <div key={item.id} data-aos="fade-up" className="dj-card p-6 space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#F04422]">
                  {item.period}
                </div>
                <h3 className="text-lg font-extrabold">{item.role}</h3>
                <div className="text-sm font-semibold text-[var(--dj-muted)]">
                  {item.company}
                </div>
                <p className="text-sm text-[var(--dj-muted)] leading-relaxed pt-1">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="dj-display text-3xl sm:text-4xl font-extrabold mb-6" data-aos="fade-up">
            Education
          </h2>
          <div className="space-y-4">
            {education.map((item) => (
              <div key={item.id} data-aos="fade-up" className="dj-card p-6 space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#3B82F6]">
                  {item.period}
                </div>
                <h3 className="text-lg font-extrabold">{item.degree}</h3>
                <p className="text-sm font-semibold text-[var(--dj-muted)]">{item.institution}</p>
                {item.description && (
                  <p className="text-sm text-[var(--dj-muted)] leading-relaxed pt-1">
                    {item.description}
                  </p>
                )}
              </div>
            ))}
          </div>

          <h2 className="dj-display text-3xl sm:text-4xl font-extrabold mt-12 mb-5" data-aos="fade-up">
            Skills
          </h2>
          <div className="flex flex-wrap gap-2" data-aos="fade-up">
            {skills.map((skill, i) => (
              <span
                key={`${skill}-${i}`}
                className="px-4 py-2 rounded-full bg-[var(--dj-bg-elev)] border border-[var(--dj-card-border)] text-xs sm:text-sm font-semibold hover:bg-[#111111] hover:text-white dark:hover:bg-white dark:hover:text-[#111111] transition"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16 text-center">
        <h2 className="dj-display text-3xl sm:text-5xl font-extrabold mb-12" data-aos="fade-up">
          How I{" "}
          <span className="dj-serif italic font-normal text-[#F04422]">
            work
          </span>
        </h2>
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          data-gsap="stagger-group"
        >
          {processSteps.map((step, idx) => {
            const Icon = STEP_ICONS[idx % STEP_ICONS.length];
            return (
              <div
                key={step.id}
                data-gsap="stagger-item"
                className="flex flex-col items-center space-y-3"
              >
                <BlobBadge variant={(idx % 4) as 0 | 1 | 2 | 3}>
                  <Icon className="w-7 h-7 stroke-[2.2]" />
                </BlobBadge>
                <h3 className="text-base font-extrabold">{step.title}</h3>
                <p className="text-sm text-[var(--dj-muted)] leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Personal Bio */}
      <section className="relative overflow-hidden py-16">
        <div
          className="hidden md:block absolute -left-10 bottom-0 w-40 pointer-events-none select-none"
          data-gsap="parallax"
          data-speed="40"
        >
          <SunMintHalf className="w-full h-auto" />
        </div>
        <div
          className="hidden md:block absolute -right-10 bottom-0 w-44 pointer-events-none select-none"
          data-gsap="parallax"
          data-speed="50"
        >
          <CoralRibbon className="w-full h-auto" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 text-center space-y-5" data-aos="fade-up">
          <div className="w-16 h-16 rounded-2xl bg-[#111111] text-white dark:bg-[#f5f3ee] dark:text-[#111111] font-extrabold text-xl grid place-items-center mx-auto shadow-lg -rotate-3">
            {settings.personalBioMonogram}
          </div>
          <h2 className="dj-display text-3xl sm:text-5xl font-extrabold">
            {settings.personalBioHeading}{" "}
            <span className="dj-serif italic font-normal text-[#F04422]">
              {settings.personalBioAccent}
            </span>
          </h2>
          <p className="text-base sm:text-lg text-[var(--dj-muted)] leading-relaxed">
            {settings.personalBioText}
          </p>
        </div>
      </section>

      {/* Services & Tools */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14 space-y-12">
        <div>
          <h2 className="dj-display text-3xl sm:text-4xl font-extrabold mb-6" data-aos="fade-up">
            What I{" "}
            <span className="dj-serif italic font-normal text-[#3B82F6]">
              offer
            </span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" data-gsap="stagger-group">
            {services.map((srv) => (
              <div key={srv.id} data-gsap="stagger-item" className="dj-card p-6 space-y-2">
                <h3 className="text-base font-extrabold">{srv.title}</h3>
                <p className="text-sm text-[var(--dj-muted)] leading-relaxed">
                  {srv.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="dj-display text-3xl sm:text-4xl font-extrabold mb-6" data-aos="fade-up">
            Tools I{" "}
            <span className="dj-serif italic font-normal text-[#2ED5B4]">
              use
            </span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5" data-gsap="stagger-group">
            {tools.map((tool) => (
              <div key={tool.id} data-gsap="stagger-item" className="dj-card p-6 space-y-2">
                <h3 className="text-base font-extrabold">{tool.title}</h3>
                <p className="text-sm text-[var(--dj-muted)] leading-relaxed">
                  {tool.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
