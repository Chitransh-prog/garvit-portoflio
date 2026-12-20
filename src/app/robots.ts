import type { MetadataRoute } from "next";
import { getPublicSiteData } from "@/lib/db";
import { getBaseUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const { settings } = await getPublicSiteData();
  const base = getBaseUrl(settings);

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/", "/api/admin/", "/api/auth/"],
      },
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "PerplexityBot",
          "Google-Extended",
          "Applebot-Extended",
        ],
        allow: ["/", "/work", "/gallery", "/about", "/contact", "/llms.txt", "/llms-full.txt"],
        disallow: ["/admin", "/admin/", "/api/admin/", "/api/auth/"],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
