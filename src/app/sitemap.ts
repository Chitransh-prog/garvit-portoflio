import type { MetadataRoute } from "next";
import { getPublicSiteData } from "@/lib/db";
import { absoluteUrl, getBaseUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { settings, projects, gallery } = await getPublicSiteData();
  const base = getBaseUrl(settings);

  const latestProjectDate = projects.reduce<Date>((acc, p) => {
    const d = new Date(p.updatedAt || p.createdAt);
    return !Number.isNaN(d.getTime()) && d > acc ? d : acc;
  }, new Date());

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: base,
      lastModified: latestProjectDate,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [absoluteUrl(settings.avatar, settings)],
    },
    {
      url: `${base}/work`,
      lastModified: latestProjectDate,
      changeFrequency: "weekly",
      priority: 0.9,
      images: projects.slice(0, 6).map((p) => absoluteUrl(p.cover, settings)),
    },
    {
      url: `${base}/gallery`,
      lastModified: latestProjectDate,
      changeFrequency: "monthly",
      priority: 0.8,
      images: gallery.slice(0, 10).map((g) => absoluteUrl(g.src, settings)),
    },
    {
      url: `${base}/about`,
      lastModified: latestProjectDate,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [absoluteUrl(settings.avatar, settings)],
    },
    {
      url: `${base}/contact`,
      lastModified: latestProjectDate,
      changeFrequency: "yearly",
      priority: 0.7,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${base}/${project.slug}`,
    lastModified: new Date(project.updatedAt || project.createdAt),
    changeFrequency: "monthly",
    priority: project.featured ? 0.9 : 0.8,
    images: (project.images.length > 0 ? project.images : [project.cover]).map((src) =>
      absoluteUrl(src, settings)
    ),
  }));

  return [...staticRoutes, ...projectRoutes];
}
