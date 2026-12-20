import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { createSeedData } from "./seed";
import type { PortfolioDatabase, PublicAdminUser, PublicSitePayload } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "db.json");
export const UPLOADS_DIR = path.join(DATA_DIR, "uploads");
export const PUBLIC_IMAGES_DIR = path.join(process.cwd(), "public", "images");

let writeChain: Promise<void> = Promise.resolve();

async function ensureSeeded(): Promise<PortfolioDatabase> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(UPLOADS_DIR, { recursive: true });

  try {
    const raw = await fs.readFile(DB_PATH, "utf8");
    const parsed = JSON.parse(raw) as PortfolioDatabase;
    if (parsed && Array.isArray(parsed.projects) && parsed.settings && Array.isArray(parsed.admins)) {
      return parsed;
    }
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code !== "ENOENT") {
      throw err;
    }
  }

  const adminEmail = (process.env.ADMIN_EMAIL || "admin@garvitgupta.design").trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || "Admin@12345";
  const adminName = (process.env.ADMIN_NAME || "Garvit Gupta").trim();
  const passwordHash = await bcrypt.hash(adminPassword, 10);
  const seeded = createSeedData(passwordHash, adminEmail, adminName);
  await atomicWrite(seeded);
  return seeded;
}

async function atomicWrite(db: PortfolioDatabase): Promise<void> {
  const tmpPath = path.join(DATA_DIR, `db.${crypto.randomUUID()}.tmp`);
  await fs.writeFile(tmpPath, JSON.stringify(db, null, 2), "utf8");
  await fs.rename(tmpPath, DB_PATH);
}

export async function readDb(): Promise<PortfolioDatabase> {
  return ensureSeeded();
}

export async function mutateDb<T>(mutator: (db: PortfolioDatabase) => T | Promise<T>): Promise<T> {
  let result!: T;
  let caught: unknown;

  const task = writeChain.then(async () => {
    try {
      const db = await ensureSeeded();
      result = await mutator(db);
      await atomicWrite(db);
    } catch (err) {
      caught = err;
    }
  });

  writeChain = task.then(
    () => undefined,
    () => undefined
  );

  await task;
  if (caught !== undefined) {
    throw caught;
  }
  return result;
}

export function generateId(prefix: string): string {
  return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
}

export function toPublicAdmin(admin: PortfolioDatabase["admins"][number]): PublicAdminUser {
  return {
    id: admin.id,
    name: admin.name,
    email: admin.email,
    role: admin.role,
    createdAt: admin.createdAt,
    updatedAt: admin.updatedAt,
  };
}

export async function getPublicSiteData(): Promise<PublicSitePayload> {
  const db = await readDb();
  return {
    settings: db.settings,
    projects: [...db.projects].filter((p) => p.published).sort((a, b) => a.order - b.order),
    gallery: [...db.gallery].filter((g) => g.published).sort((a, b) => a.order - b.order),
    testimonials: [...db.testimonials].filter((t) => t.published).sort((a, b) => a.order - b.order),
    experience: [...db.experience].sort((a, b) => a.order - b.order),
    education: [...db.education].sort((a, b) => a.order - b.order),
    skills: db.skills,
    processSteps: [...db.processSteps].sort((a, b) => a.order - b.order),
    services: [...db.services].sort((a, b) => a.order - b.order),
    tools: [...db.tools].sort((a, b) => a.order - b.order),
  };
}

export async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 10);
}
