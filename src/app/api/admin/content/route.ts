import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi } from "@/lib/auth";
import { generateId, mutateDb, readDb } from "@/lib/db";
import {
  educationInputSchema,
  experienceInputSchema,
  processStepSchema,
  simpleCardSchema,
  siteSettingsPatchSchema,
  testimonialInputSchema,
} from "@/lib/validation";

export const dynamic = "force-dynamic";

const contentPatchSchema = z.object({
  settings: siteSettingsPatchSchema.optional(),
  skills: z.array(z.string().trim().min(1).max(80)).optional(),
  testimonials: z
    .array(testimonialInputSchema.extend({ id: z.string().optional() }))
    .optional(),
  experience: z
    .array(experienceInputSchema.extend({ id: z.string().optional() }))
    .optional(),
  education: z
    .array(educationInputSchema.extend({ id: z.string().optional() }))
    .optional(),
  processSteps: z
    .array(processStepSchema.extend({ id: z.string().optional() }))
    .optional(),
  services: z
    .array(simpleCardSchema.extend({ id: z.string().optional() }))
    .optional(),
  tools: z
    .array(simpleCardSchema.extend({ id: z.string().optional() }))
    .optional(),
});

export async function GET(req: NextRequest) {
  const auth = await requireAdminApi(req);
  if ("errorResponse" in auth) return auth.errorResponse;

  const db = await readDb();
  return NextResponse.json({
    settings: db.settings,
    testimonials: [...db.testimonials].sort((a, b) => a.order - b.order),
    experience: [...db.experience].sort((a, b) => a.order - b.order),
    education: [...db.education].sort((a, b) => a.order - b.order),
    skills: db.skills,
    processSteps: [...db.processSteps].sort((a, b) => a.order - b.order),
    services: [...db.services].sort((a, b) => a.order - b.order),
    tools: [...db.tools].sort((a, b) => a.order - b.order),
  });
}

export async function PUT(req: NextRequest) {
  const auth = await requireAdminApi(req);
  if ("errorResponse" in auth) return auth.errorResponse;

  const body = await req.json().catch(() => null);
  const parsed = contentPatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid content payload", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  const updated = await mutateDb((db) => {
    if (parsed.data.settings) {
      db.settings = { ...db.settings, ...parsed.data.settings };
    }
    if (parsed.data.skills) {
      db.skills = parsed.data.skills;
    }
    if (parsed.data.testimonials) {
      db.testimonials = parsed.data.testimonials.map((t, idx) => ({
        id: t.id || generateId("test"),
        quote: t.quote,
        author: t.author,
        role: t.role,
        tag: t.tag,
        published: t.published,
        order: idx,
      }));
    }
    if (parsed.data.experience) {
      db.experience = parsed.data.experience.map((e, idx) => ({
        id: e.id || generateId("exp"),
        period: e.period,
        role: e.role,
        company: e.company,
        description: e.description,
        order: idx,
      }));
    }
    if (parsed.data.education) {
      db.education = parsed.data.education.map((e, idx) => ({
        id: e.id || generateId("edu"),
        period: e.period,
        degree: e.degree,
        institution: e.institution,
        description: e.description || "",
        order: idx,
      }));
    }
    if (parsed.data.processSteps) {
      db.processSteps = parsed.data.processSteps.map((s, idx) => ({
        id: s.id || generateId("proc"),
        icon: s.icon,
        title: s.title,
        description: s.description,
        order: idx,
      }));
    }
    if (parsed.data.services) {
      db.services = parsed.data.services.map((s, idx) => ({
        id: s.id || generateId("srv"),
        title: s.title,
        description: s.description,
        order: idx,
      }));
    }
    if (parsed.data.tools) {
      db.tools = parsed.data.tools.map((t, idx) => ({
        id: t.id || generateId("tool"),
        title: t.title,
        description: t.description,
        order: idx,
      }));
    }

    return {
      settings: db.settings,
      testimonials: db.testimonials,
      experience: db.experience,
      education: db.education,
      skills: db.skills,
      processSteps: db.processSteps,
      services: db.services,
      tools: db.tools,
    };
  });

  return NextResponse.json(updated);
}
