import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyClient } from "@/components/portfolio/CaseStudyClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPublicSiteData } from "@/lib/db";
import { buildCaseStudySchema, buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { projects, settings } = await getPublicSiteData();
  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    return buildPageMetadata({
      settings,
      title: "Project Not Found",
      description: "The requested case study could not be found.",
      path: `/${slug}`,
      noIndex: true,
    });
  }
  return buildPageMetadata({
    settings,
    title: `${project.name} — ${project.type} Case Study`,
    description: `${project.tagline} Platform: ${project.platform}. Scope: ${project.screens}.`,
    path: `/${project.slug}`,
    image: project.cover,
    type: "article",
    keywords: [project.name, project.type, project.platform, ...project.tags, "case study", settings.siteName],
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getPublicSiteData();
  const { projects, settings } = data;
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) {
    notFound();
  }

  const project = projects[idx];
  const nextProject = projects.length > 1 ? projects[(idx + 1) % projects.length] : null;
  const schema = buildCaseStudySchema(data, project);

  return (
    <>
      <JsonLd data={schema} />
      <CaseStudyClient
        project={project}
        nextProject={nextProject}
        figmaBaseUrl={settings.figmaBaseUrl}
      />
    </>
  );
}
