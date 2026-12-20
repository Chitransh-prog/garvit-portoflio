import type { Metadata } from "next";
import { ArrowUpRight, Download, MapPin } from "lucide-react";
import { ContactForm } from "@/components/portfolio/ContactForm";
import { PinkOval, VermilionArc } from "@/components/portfolio/PlayfulShapes";
import { SiteIcon } from "@/components/portfolio/SiteIcons";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPublicSiteData } from "@/lib/db";
import { buildContactSchema, buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublicSiteData();
  return buildPageMetadata({
    settings,
    title: "Contact — Hire a UI/UX & Product Designer",
    description: `Get in touch with ${settings.siteName} in ${settings.aboutLocation} via email, WhatsApp, or phone for UI/UX, app, website, and branding projects.`,
    path: "/contact",
    keywords: ["hire UI/UX designer", "contact Garvit Gupta", "freelance product designer India", "design inquiry"],
  });
}

const COLORS = ["#F04422", "#3B82F6", "#2ED5B4", "#FF8CE0", "#FACC15"];

export default async function ContactPage() {
  const data = await getPublicSiteData();
  const { settings } = data;
  const schema = buildContactSchema(data);

  const channels = [
    { icon: "tel" as const, label: "Call me", value: settings.phone, href: `tel:${settings.phoneRaw}` },
    { icon: "mail" as const, label: "Email me", value: settings.email, href: `mailto:${settings.email}` },
    { icon: "wa" as const, label: "WhatsApp", value: "Chat now", href: settings.whatsappUrl },
    { icon: "be" as const, label: "Behance", value: settings.behanceLabel, href: settings.behanceUrl },
    { icon: "ig" as const, label: "Instagram", value: settings.instagramLabel, href: settings.instagramUrl },
  ];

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
          className="hidden md:block absolute -right-10 top-4 w-40 pointer-events-none select-none"
          data-gsap="parallax"
          data-speed="55"
        >
          <PinkOval className="w-full h-auto" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 space-y-4">
          <div
            data-gsap="hero"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--dj-bg-elev)] border border-[var(--dj-card-border)] text-xs font-semibold"
          >
            <span className="dj-pulse-dot" />
            Usually replies within a few hours
          </div>
          <h1
            data-gsap="hero"
            className="dj-display text-[clamp(2.8rem,6.5vw,4.8rem)] font-extrabold"
          >
            Let’s{" "}
            <span className="dj-serif italic font-normal text-[#F04422]">
              Connect.
            </span>
          </h1>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-3" data-aos="fade-right">
          {channels.map((c, idx) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="dj-card p-4 flex items-center gap-4 group"
            >
              <span
                className="w-12 h-12 rounded-2xl grid place-items-center shrink-0 text-[#111111] [&_svg]:w-5 [&_svg]:h-5 [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:stroke-2"
                style={{ backgroundColor: COLORS[idx % COLORS.length] }}
              >
                <SiteIcon name={c.icon} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--dj-muted)]">
                  {c.label}
                </div>
                <div className="text-sm sm:text-base font-extrabold truncate">
                  {c.value}
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[var(--dj-muted)] group-hover:text-[var(--dj-fg)] shrink-0 transition" />
            </a>
          ))}

          {settings.address && (
            <div className="dj-card p-4 flex items-center gap-4">
              <span className="w-12 h-12 rounded-2xl grid place-items-center shrink-0 bg-[#111111] text-white dark:bg-[#f5f3ee] dark:text-[#111111]">
                <MapPin className="w-5 h-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--dj-muted)]">
                  Location
                </div>
                <div className="text-sm font-bold leading-snug">
                  {settings.address}
                </div>
              </div>
            </div>
          )}

          <a
            href={settings.resumeUrl || "/api/resume"}
            download="Garvit-Gupta-Resume.pdf"
            className="dj-card p-4 flex items-center gap-4 group"
          >
            <span className="w-12 h-12 rounded-2xl grid place-items-center shrink-0 bg-[#F04422] text-white">
              <Download className="w-5 h-5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--dj-muted)]">
                Resume
              </div>
              <div className="text-sm sm:text-base font-extrabold">
                Download Resume (PDF)
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[var(--dj-muted)] group-hover:text-[var(--dj-fg)] shrink-0 transition" />
          </a>
        </div>

        <div className="lg:col-span-7">
          <ContactForm email={settings.email} />
        </div>
      </section>
    </>
  );
}
