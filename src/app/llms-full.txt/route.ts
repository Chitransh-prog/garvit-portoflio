import { NextResponse } from "next/server";
import { getPublicSiteData } from "@/lib/db";
import { getBaseUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = await getPublicSiteData();
  const { settings, projects, experience, education, skills, services, tools, testimonials } = data;
  const base = getBaseUrl(settings);

  const lines: string[] = [
    `# ${settings.siteName} — Complete Portfolio Reference`,
    "",
    `Location: ${settings.address || settings.aboutLocation}`,
    `Resume PDF: ${base}/resume/garvit-gupta-resume.pdf`,
    `Website: ${base}`,
    `Email: ${settings.email}`,
    `Phone: ${settings.phone}`,
    `WhatsApp: ${settings.whatsappUrl}`,
    `Behance: ${settings.behanceUrl}`,
    `Instagram: ${settings.instagramUrl}`,
    "",
    "## Bio",
    settings.personalBioText,
    "",
    "## Services",
    ...services.map((s) => `- **${s.title}**: ${s.description}`),
    "",
    "## Tools",
    ...tools.map((t) => `- **${t.title}**: ${t.description}`),
    "",
    "## Skills",
    skills.join(", "),
    "",
    "## Experience",
    ...experience.map(
      (e) => `- **${e.role}** at ${e.company} (${e.period}): ${e.description}`
    ),
    "",
    "## Education",
    ...education.map((e) =>
      `- **${e.degree}**, ${e.institution} (${e.period})${e.description ? `: ${e.description}` : ""}`
    ),
    "",
    "## Case Studies",
    ...projects.flatMap((p) => [
      `### ${p.name} (${p.type})`,
      `URL: ${base}/${p.slug}`,
      `Platform: ${p.platform} | Scope: ${p.screens} | Tool: ${p.tool}`,
      `Summary: ${p.tagline}`,
      `Goal: ${p.challenge}`,
      `Approach: ${p.approach}`,
      `Tags: ${p.tags.join(", ")}`,
      ...(p.flow.length > 0
        ? ["Flow:", ...p.flow.map((f, i) => `${i + 1}. ${f.t}: ${f.d}`)]
        : []),
      "",
    ]),
  ];

  if (testimonials.length > 0) {
    lines.push(
      "## Client Testimonials",
      ...testimonials.map((t) => `- "${t.quote}" — ${t.author}, ${t.role}`),
      ""
    );
  }

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
