import type { MetadataRoute } from "next";
import { getPublicSiteData } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const { settings } = await getPublicSiteData();

  return {
    name: `${settings.siteName} — UI/UX & Product Designer`,
    short_name: settings.siteName,
    description: settings.metaDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#faf7f2",
    theme_color: "#111111",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
