import { z } from "zod";

export const safeImageSrcSchema = z
  .string()
  .trim()
  .min(1)
  .max(500)
  .refine(
    (val) =>
      val.startsWith("/images/") ||
      val.startsWith("/api/media/") ||
      val.startsWith("https://") ||
      val.startsWith("http://"),
    "Image path must start with /images/, /api/media/, http://, or https://"
  );

export const safeUrlSchema = z
  .string()
  .trim()
  .max(500)
  .refine(
    (val) =>
      val === "" ||
      val.startsWith("https://") ||
      val.startsWith("http://") ||
      val.startsWith("mailto:") ||
      val.startsWith("tel:") ||
      val.startsWith("/"),
    "Invalid URL protocol"
  );

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(1, "Password is required").max(200),
});

export const passwordUpdateSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  name: z.string().trim().min(1).max(100).optional(),
  email: z.string().trim().email().optional(),
  newPassword: z.string().min(8, "New password must be at least 8 characters").max(200).optional(),
});

export const projectFlowStepSchema = z.object({
  t: z.string().trim().min(1, "Step title is required").max(120),
  d: z.string().trim().min(1, "Step description is required").max(500),
});

export const projectInputSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must use lowercase letters, numbers, and hyphens only"),
  name: z.string().trim().min(1, "Project name is required").max(120),
  type: z.string().trim().min(1, "Project type is required").max(80),
  figma: z.string().trim().max(300).default(""),
  color: z
    .string()
    .trim()
    .regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex code"),
  tagline: z.string().trim().min(1, "Tagline is required").max(300),
  challenge: z.string().trim().min(1, "Challenge is required").max(1000),
  approach: z.string().trim().min(1, "Approach is required").max(1000),
  screens: z.string().trim().min(1, "Scope is required").max(100),
  cover: safeImageSrcSchema,
  images: z.array(safeImageSrcSchema).default([]),
  tags: z.array(z.string().trim().min(1).max(50)).default([]),
  platform: z.string().trim().min(1, "Platform is required").max(100),
  tool: z.string().trim().min(1).max(80).default("Figma"),
  flow: z.array(projectFlowStepSchema).default([]),
  details: z.array(z.string().trim().min(1).max(200)).default([]),
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
  order: z.number().int().min(0).max(10000).optional(),
});

export const galleryInputSchema = z.object({
  src: safeImageSrcSchema,
  alt: z.string().trim().min(1, "Alt text is required").max(200),
  caption: z.string().trim().max(300).default(""),
  category: z.string().trim().max(80).default("Branding"),
  projectSlug: z.string().trim().max(100).default(""),
  published: z.boolean().default(true),
  order: z.number().int().min(0).max(10000).optional(),
});

export const testimonialInputSchema = z.object({
  quote: z.string().trim().min(1).max(600),
  author: z.string().trim().min(1).max(100),
  role: z.string().trim().min(1).max(120),
  tag: z.string().trim().max(50).default(""),
  published: z.boolean().default(true),
  order: z.number().int().min(0).optional(),
});

export const experienceInputSchema = z.object({
  period: z.string().trim().min(1).max(80),
  role: z.string().trim().min(1).max(120),
  company: z.string().trim().min(1).max(160),
  description: z.string().trim().min(1).max(1000),
  order: z.number().int().min(0).optional(),
});

export const educationInputSchema = z.object({
  period: z.string().trim().min(1).max(80),
  degree: z.string().trim().min(1).max(160),
  institution: z.string().trim().min(1).max(160),
  description: z.string().trim().max(800).optional(),
  order: z.number().int().min(0).optional(),
});

export const simpleCardSchema = z.object({
  title: z.string().trim().min(1).max(120),
  description: z.string().trim().min(1).max(400),
  order: z.number().int().min(0).optional(),
});

export const processStepSchema = z.object({
  icon: z.string().trim().min(1).max(20),
  title: z.string().trim().min(1).max(80),
  description: z.string().trim().min(1).max(400),
  order: z.number().int().min(0).optional(),
});

export const contactMessageSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  email: z.string().trim().email("Valid email is required").max(160).optional().or(z.literal("")),
  subject: z.string().trim().min(1, "Subject is required").max(200),
  message: z.string().trim().min(1, "Message is required").max(4000),
});

export const siteSettingsPatchSchema = z.object({
  siteUrl: z
    .string()
    .trim()
    .url("Enter a valid https:// or http:// URL")
    .max(200)
    .optional(),
  siteName: z.string().trim().min(1).max(80).optional(),
  siteAccentWord: z.string().max(10).optional(),
  metaTitle: z.string().trim().min(1).max(160).optional(),
  metaDescription: z.string().trim().max(300).optional(),
  defaultTheme: z.enum(["dark", "light"]).optional(),
  avatar: safeImageSrcSchema.optional(),
  heroGreeting: z.string().trim().max(80).optional(),
  heroLine1: z.string().trim().min(1).max(60).optional(),
  heroLine2: z.string().trim().max(60).optional(),
  heroAccentWord: z.string().trim().max(60).optional(),
  availabilityText: z.string().trim().max(80).optional(),
  stickerLabel: z.string().trim().max(40).optional(),
  processHeadingLine1: z.string().trim().max(100).optional(),
  processHeadingLine2: z.string().trim().max(100).optional(),
  processAccent: z.string().trim().max(80).optional(),
  processSubtitle: z.string().trim().max(260).optional(),
  selectedWorkEyebrow: z.string().trim().max(80).optional(),
  selectedWorkHeading: z.string().trim().max(60).optional(),
  selectedWorkAccent: z.string().trim().max(60).optional(),
  testimonialsEyebrow: z.string().trim().max(80).optional(),
  heroRoles: z.array(z.string().trim().min(1).max(60)).min(1).optional(),
  heroSubtitle: z.string().trim().max(240).optional(),
  heroPrimaryCta: z.string().trim().max(60).optional(),
  heroSecondaryCta: z.string().trim().max(60).optional(),
  marqueeItems: z.array(z.string().trim().min(1).max(60)).optional(),
  featuredBrandEyebrow: z.string().trim().max(60).optional(),
  featuredBrandTitle: z.string().trim().max(80).optional(),
  featuredBrandAccent: z.string().trim().max(80).optional(),
  featuredBrandDescription: z.string().trim().max(500).optional(),
  featuredBrandSlug: z.string().trim().max(100).optional(),
  featuredBrandCta: z.string().trim().max(60).optional(),
  featuredBrandImages: z
    .array(
      z.object({
        src: safeImageSrcSchema,
        alt: z.string().trim().max(160),
      })
    )
    .max(6)
    .optional(),
  aboutHeadline: z.string().trim().max(80).optional(),
  aboutAccent: z.string().trim().max(80).optional(),
  aboutSubtitle: z.string().trim().max(160).optional(),
  aboutDescription: z.string().trim().max(800).optional(),
  aboutLocation: z.string().trim().max(100).optional(),
  address: z.string().trim().max(240).optional(),
  resumeUrl: safeUrlSchema.optional(),
  personalBioHeading: z.string().trim().max(80).optional(),
  personalBioAccent: z.string().trim().max(80).optional(),
  personalBioText: z.string().trim().max(1200).optional(),
  personalBioMonogram: z.string().trim().max(6).optional(),
  footerCtaText: z.string().trim().max(100).optional(),
  footerCtaAccent: z.string().trim().max(100).optional(),
  footerCtaButton: z.string().trim().max(60).optional(),
  footerTagline: z.string().trim().max(200).optional(),
  footerBigWordmark: z.string().trim().max(40).optional(),
  phone: z.string().trim().max(40).optional(),
  phoneRaw: z.string().trim().max(30).optional(),
  email: z.string().trim().email().optional(),
  whatsappUrl: safeUrlSchema.optional(),
  behanceUrl: safeUrlSchema.optional(),
  behanceLabel: z.string().trim().max(80).optional(),
  instagramUrl: safeUrlSchema.optional(),
  instagramLabel: z.string().trim().max(80).optional(),
  figmaBaseUrl: safeUrlSchema.optional(),
});

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}
