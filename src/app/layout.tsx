import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk, Instrument_Serif } from "next/font/google";
import { getPublicSiteData } from "@/lib/db";
import { getBaseUrl } from "@/lib/seo";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf7f2" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0e11" },
  ],
};

export async function generateMetadata(): Promise<Metadata> {
  try {
    const data = await getPublicSiteData();
    const { settings } = data;
    const base = getBaseUrl(settings);

    return {
      metadataBase: new URL(base),
      title: {
        default: settings.metaTitle,
        template: `%s | ${settings.siteName}`,
      },
      description: settings.metaDescription,
      applicationName: settings.siteName,
      authors: [{ name: settings.siteName, url: base }],
      creator: settings.siteName,
      publisher: settings.siteName,
      category: "design",
      formatDetection: { email: true, address: true, telephone: true },
      keywords: [
        "Garvit Gupta",
        "UI/UX designer",
        "product designer",
        "UI UX designer New Delhi",
        "branding designer India",
        "packaging design",
        "mobile app UI design",
        "web app design",
        "Figma designer",
        "portfolio",
      ],
      alternates: {
        canonical: base,
      },
      robots: {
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
        type: "website",
        locale: "en_IN",
        url: base,
        siteName: settings.siteName,
        title: settings.metaTitle,
        description: settings.metaDescription,
      },
      twitter: {
        card: "summary_large_image",
        title: settings.metaTitle,
        description: settings.metaDescription,
      },
      verification: {
        google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
      },
    };
  } catch {
    return {
      title: "Garvit Gupta | UI/UX and Product Designer",
      description:
        "UI/UX, product and branding designer. See app, web and packaging design case studies.",
    };
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let defaultTheme = "light";
  try {
    const data = await getPublicSiteData();
    defaultTheme = data.settings.defaultTheme || "light";
  } catch {
    defaultTheme = "light";
  }

  return (
    <html
      lang="en-IN"
      data-theme={defaultTheme}
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('dj-theme');if(t==='dark'||t==='light'){document.documentElement.dataset.theme=t;}}catch(e){}`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
