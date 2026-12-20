export interface ProjectFlowStep {
  t: string;
  d: string;
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  type: string;
  figma: string;
  color: string;
  tagline: string;
  challenge: string;
  approach: string;
  screens: string;
  cover: string; // URL path e.g. "/images/uvpay.jpg" or "/api/media/..."
  images: string[]; // Array of URL paths
  tags: string[];
  platform: string;
  tool: string;
  flow: ProjectFlowStep[];
  details: string[];
  featured: boolean;
  published: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  projectSlug: string;
  published: boolean;
  order: number;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  tag: string;
  published: boolean;
  order: number;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  description: string;
  order: number;
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  description?: string;
  order: number;
}

export interface SimpleCardItem {
  id: string;
  title: string;
  description: string;
  order: number;
}

export interface ProcessStep {
  id: string;
  icon: string;
  title: string;
  description: string;
  order: number;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "unread" | "read" | "archived";
  createdAt: string;
}

export interface SiteSettings {
  siteUrl: string;
  siteName: string;
  siteAccentWord: string;
  metaTitle: string;
  metaDescription: string;
  defaultTheme: "dark" | "light";
  avatar: string;
  heroGreeting: string;
  heroLine1: string;
  heroLine2: string;
  heroAccentWord?: string;
  availabilityText?: string;
  stickerLabel?: string;
  processHeadingLine1?: string;
  processHeadingLine2?: string;
  processAccent?: string;
  processSubtitle?: string;
  selectedWorkEyebrow?: string;
  selectedWorkHeading?: string;
  selectedWorkAccent?: string;
  testimonialsEyebrow?: string;
  heroRoles: string[];
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  marqueeItems: string[];
  featuredBrandEyebrow: string;
  featuredBrandTitle: string;
  featuredBrandAccent: string;
  featuredBrandDescription: string;
  featuredBrandSlug: string;
  featuredBrandCta: string;
  featuredBrandImages: { src: string; alt: string }[];
  aboutHeadline: string;
  aboutAccent: string;
  aboutSubtitle: string;
  aboutDescription: string;
  aboutLocation: string;
  address: string;
  resumeUrl: string;
  personalBioHeading: string;
  personalBioAccent: string;
  personalBioText: string;
  personalBioMonogram: string;
  footerCtaText: string;
  footerCtaAccent: string;
  footerCtaButton: string;
  footerTagline: string;
  footerBigWordmark: string;
  phone: string;
  phoneRaw: string;
  email: string;
  whatsappUrl: string;
  behanceUrl: string;
  behanceLabel: string;
  instagramUrl: string;
  instagramLabel: string;
  figmaBaseUrl: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: "admin";
  createdAt: string;
  updatedAt: string;
}

export interface PublicAdminUser {
  id: string;
  name: string;
  email: string;
  role: "admin";
  createdAt: string;
  updatedAt: string;
}

export interface PortfolioDatabase {
  version: number;
  settings: SiteSettings;
  projects: Project[];
  gallery: GalleryItem[];
  testimonials: Testimonial[];
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: string[];
  processSteps: ProcessStep[];
  services: SimpleCardItem[];
  tools: SimpleCardItem[];
  messages: ContactMessage[];
  admins: AdminUser[];
}

export interface PublicSitePayload {
  settings: SiteSettings;
  projects: Project[];
  gallery: GalleryItem[];
  testimonials: Testimonial[];
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: string[];
  processSteps: ProcessStep[];
  services: SimpleCardItem[];
  tools: SimpleCardItem[];
}
