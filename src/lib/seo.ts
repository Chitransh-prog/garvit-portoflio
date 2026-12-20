import type { Metadata } from "next";
import type {
  GalleryItem,
  Project,
  PublicSitePayload,
  SiteSettings,
} from "./types";

export function getBaseUrl(settings?: Pick<SiteSettings, "siteUrl">): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    settings?.siteUrl ||
    "https://garvit-gupta-ten.vercel.app";
  return raw.trim().replace(/\/+$/, "");
}

export function absoluteUrl(path: string, settings?: Pick<SiteSettings, "siteUrl">): string {
  const base = getBaseUrl(settings);
  if (!path) return base;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${base}${path.startsWith("/") ? "" : "/"}${path}`;
}

export function buildPageMetadata({
  settings,
  title,
  description,
  path = "/",
  image,
  keywords = [],
  type = "website",
  noIndex = false,
}: {
  settings: SiteSettings;
  title: string;
  description: string;
  path?: string;
  image?: string;
  keywords?: string[];
  type?: "website" | "article" | "profile";
  noIndex?: boolean;
}): Metadata {
  const canonical = absoluteUrl(path, settings);
  const ogImage = absoluteUrl(image || "/opengraph-image", settings);

  return {
    title,
    description,
    keywords: keywords.length > 0 ? keywords : undefined,
    alternates: {
      canonical,
    },
    robots: noIndex
      ? { index: false, follow: false, nocache: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      type,
      locale: "en_IN",
      url: canonical,
      siteName: settings.siteName,
      title,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export function buildBreadcrumbSchema(
  settings: SiteSettings,
  items: { name: string; path: string }[]
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path, settings),
    })),
  };
}

export function buildPersonEntity(data: PublicSitePayload) {
  const { settings, skills, education, experience } = data;
  const base = getBaseUrl(settings);
  const sameAs = [settings.behanceUrl, settings.instagramUrl].filter(
    (u) => u && u.startsWith("http")
  );

  return {
    "@type": "Person",
    "@id": `${base}/#person`,
    name: settings.siteName,
    url: base,
    image: absoluteUrl(settings.avatar, settings),
    jobTitle: "UI/UX, Product & Graphic Designer",
    description: settings.personalBioText || settings.metaDescription,
    email: settings.email ? `mailto:${settings.email}` : undefined,
    telephone: settings.phoneRaw || undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: "35, Jangpura Rd, Bhogal",
      addressLocality: "New Delhi",
      addressRegion: "Delhi",
      postalCode: "110014",
      addressCountry: "IN",
    },
    knowsAbout: skills,
    alumniOf: education.map((edu) => ({
      "@type": "EducationalOrganization",
      name: edu.institution,
    })),
    hasOccupation: experience.slice(0, 1).map((exp) => ({
      "@type": "Occupation",
      name: exp.role,
      occupationLocation: {
        "@type": "City",
        name: "New Delhi",
      },
    })),
    sameAs,
  };
}

export function buildHomeSchema(data: PublicSitePayload) {
  const { settings, services } = data;
  const base = getBaseUrl(settings);

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildPersonEntity(data),
      {
        "@type": "WebSite",
        "@id": `${base}/#website`,
        url: base,
        name: settings.siteName,
        description: settings.metaDescription,
        inLanguage: "en-IN",
        publisher: { "@id": `${base}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${base}/#profilepage`,
        url: base,
        name: settings.metaTitle,
        description: settings.metaDescription,
        mainEntity: { "@id": `${base}/#person` },
        isPartOf: { "@id": `${base}/#website` },
        inLanguage: "en-IN",
      },
      {
        "@type": "ProfessionalService",
        "@id": `${base}/#service`,
        name: `${settings.siteName} Design Studio`,
        url: base,
        image: absoluteUrl(settings.avatar, settings),
        description: settings.metaDescription,
        telephone: settings.phoneRaw || undefined,
        email: settings.email || undefined,
        areaServed: [
          { "@type": "City", name: "New Delhi" },
          { "@type": "Country", name: "India" },
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "New Delhi",
          addressRegion: "Delhi",
          addressCountry: "IN",
        },
        founder: { "@id": `${base}/#person` },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Design Services",
          itemListElement: services.map((srv) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: srv.title,
              description: srv.description,
            },
          })),
        },
      },
    ],
  };
}

export function buildWorkSchema(data: PublicSitePayload) {
  const { settings, projects } = data;
  const base = getBaseUrl(settings);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${base}/work#collection`,
        url: `${base}/work`,
        name: `Design Projects & Case Studies | ${settings.siteName}`,
        description: `Explore ${projects.length} UI/UX, product, web app, mobile app, and branding case studies by ${settings.siteName}.`,
        isPartOf: { "@id": `${base}/#website` },
        author: { "@id": `${base}/#person` },
        inLanguage: "en-IN",
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: projects.length,
          itemListElement: projects.map((project, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            item: {
              "@type": "CreativeWork",
              name: project.name,
              description: project.tagline,
              url: `${base}/${project.slug}`,
              image: absoluteUrl(project.cover, settings),
              genre: project.type,
              keywords: project.tags.join(", "),
              creator: { "@id": `${base}/#person` },
            },
          })),
        },
      },
      buildBreadcrumbSchema(settings, [
        { name: "Home", path: "/" },
        { name: "Work", path: "/work" },
      ]),
    ],
  };
}

export function buildCaseStudySchema(data: PublicSitePayload, project: Project) {
  const { settings } = data;
  const base = getBaseUrl(settings);
  const url = `${base}/${project.slug}`;
  const images = (project.images.length > 0 ? project.images : [project.cover]).map((src) =>
    absoluteUrl(src, settings)
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        mainEntityOfPage: url,
        url,
        name: `${project.name} — ${project.type} Design Case Study`,
        headline: `${project.name}: ${project.type} Design Case Study`,
        description: project.tagline,
        about: project.challenge,
        abstract: project.approach,
        genre: project.type,
        keywords: project.tags.join(", "),
        image: images,
        datePublished: project.createdAt,
        dateModified: project.updatedAt,
        inLanguage: "en-IN",
        author: { "@id": `${base}/#person` },
        creator: { "@id": `${base}/#person` },
        publisher: { "@id": `${base}/#person` },
        isPartOf: { "@id": `${base}/#website` },
      },
      buildBreadcrumbSchema(settings, [
        { name: "Home", path: "/" },
        { name: "Work", path: "/work" },
        { name: project.name, path: `/${project.slug}` },
      ]),
    ],
  };
}

export function buildGallerySchema(data: PublicSitePayload, items: GalleryItem[]) {
  const { settings } = data;
  const base = getBaseUrl(settings);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ImageGallery",
        "@id": `${base}/gallery#gallery`,
        url: `${base}/gallery`,
        name: `Design Gallery | ${settings.siteName}`,
        description:
          "Packaging, print collateral, signage, and visual identity designs created by Garvit Gupta.",
        creator: { "@id": `${base}/#person` },
        isPartOf: { "@id": `${base}/#website` },
        associatedMedia: items.map((item) => ({
          "@type": "ImageObject",
          contentUrl: absoluteUrl(item.src, settings),
          name: item.alt,
          caption: item.caption || item.alt,
          creator: { "@id": `${base}/#person` },
        })),
      },
      buildBreadcrumbSchema(settings, [
        { name: "Home", path: "/" },
        { name: "Gallery", path: "/gallery" },
      ]),
    ],
  };
}

export function buildAboutSchema(data: PublicSitePayload) {
  const { settings } = data;
  const base = getBaseUrl(settings);

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildPersonEntity(data),
      {
        "@type": "ProfilePage",
        "@id": `${base}/about#profile`,
        url: `${base}/about`,
        name: `About ${settings.siteName} | UI/UX & Product Designer`,
        description: settings.aboutDescription,
        mainEntity: { "@id": `${base}/#person` },
        isPartOf: { "@id": `${base}/#website` },
        inLanguage: "en-IN",
      },
      buildBreadcrumbSchema(settings, [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ]),
    ],
  };
}

export function buildContactSchema(data: PublicSitePayload) {
  const { settings } = data;
  const base = getBaseUrl(settings);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${base}/contact#contact`,
        url: `${base}/contact`,
        name: `Contact ${settings.siteName} | Hire a UI/UX Designer`,
        description: `Reach ${settings.siteName} in New Delhi for UI/UX, product, web, and branding design projects.`,
        isPartOf: { "@id": `${base}/#website` },
        mainEntity: {
          "@type": "Person",
          "@id": `${base}/#person`,
          name: settings.siteName,
          email: settings.email ? `mailto:${settings.email}` : undefined,
          telephone: settings.phoneRaw || undefined,
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "sales",
            email: settings.email || undefined,
            telephone: settings.phoneRaw || undefined,
            areaServed: ["IN", "Worldwide"],
            availableLanguage: ["English", "Hindi"],
          },
        },
        inLanguage: "en-IN",
      },
      buildBreadcrumbSchema(settings, [
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ]),
    ],
  };
}
