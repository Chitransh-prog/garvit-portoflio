import { NextResponse } from "next/server";
import { getPublicSiteData } from "@/lib/db";
import { getBaseUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = await getPublicSiteData();
  const { settings, projects, services, skills } = data;
  const base = getBaseUrl(settings);

  const lines: string[] = [
    `# ${settings.siteName}`,
    "",
    `> ${settings.metaDescription}`,
    "",
    `${settings.siteName} is a UI/UX, product, and graphic designer based in ${settings.aboutLocation}. Services include ${services.map((s) => s.title).join(", ")}.`,
    "",
    "## Core Pages",
    `- [Home](${base}/): Overview, selected work, process, and testimonials`,
    `- [All Work](${base}/work): ${projects.length} UI/UX, web app, mobile app, and branding case studies`,
    `- [Design Gallery](${base}/gallery): Packaging, print, and signage showcase`,
    `- [About](${base}/about): Experience, education, skills, and design process`,
    `- [Contact](${base}/contact): Project inquiries and direct contact details`,
    `- [Resume (PDF)](${base}/api/resume): Download Garvit Gupta's latest resume`,
    `- [Full Context](${base}/llms-full.txt): Complete plain-text portfolio reference`,
    "",
    "## Case Studies",
    ...projects.map(
      (p) => `- [${p.name}](${base}/${p.slug}): ${p.type} (${p.platform}) — ${p.tagline}`
    ),
    "",
    "## Skills",
    skills.join(", "),
    "",
    "## Contact",
    `- Address: ${settings.address || settings.aboutLocation}`,
    `- Email: ${settings.email}`,
    `- Phone / WhatsApp: ${settings.phone} (${settings.whatsappUrl})`,
    `- Resume PDF: ${base}/resume/garvit-gupta-resume.pdf`,
    `- Behance: ${settings.behanceUrl}`,
    `- Instagram: ${settings.instagramUrl}`,
    "",
  ];

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
