import { SiteShell } from "@/components/portfolio/SiteShell";
import { getPublicSiteData } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const data = await getPublicSiteData();
  return <SiteShell settings={data.settings}>{children}</SiteShell>;
}
