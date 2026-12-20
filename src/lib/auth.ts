import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export const AUTH_COOKIE_NAME = "gg_admin_token";
const TOKEN_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface AdminJwtPayload {
  sub: string;
  email: string;
  name: string;
  role: "admin";
  iat?: number;
  exp?: number;
}

function getJwtSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 16) {
    // Stable dev fallback only if env is omitted in local tooling;
    // production deployments must always configure JWT_SECRET.
    if (process.env.NODE_ENV === "production") {
      throw new Error("JWT_SECRET environment variable must be set (min 16 characters)");
    }
    return new TextEncoder().encode("dev-only-insecure-secret-change-in-env-local");
  }
  return new TextEncoder().encode(secret);
}

export async function signAdminToken(payload: Omit<AdminJwtPayload, "iat" | "exp">): Promise<string> {
  return new SignJWT({
    email: payload.email,
    name: payload.name,
    role: payload.role,
  })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setIssuer("garvit-portfolio")
    .setAudience("garvit-admin")
    .setExpirationTime(`${TOKEN_TTL_SECONDS}s`)
    .sign(getJwtSecret());
}

export async function verifyAdminToken(token: string): Promise<AdminJwtPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret(), {
      algorithms: ["HS256"],
      issuer: "garvit-portfolio",
      audience: "garvit-admin",
    });
    if (
      typeof payload.sub !== "string" ||
      typeof payload.email !== "string" ||
      typeof payload.name !== "string" ||
      payload.role !== "admin"
    ) {
      return null;
    }
    return {
      sub: payload.sub,
      email: payload.email,
      name: payload.name,
      role: "admin",
      iat: payload.iat,
      exp: payload.exp,
    };
  } catch {
    return null;
  }
}

export function extractTokenFromRequest(req: NextRequest): string | null {
  const authHeader = req.headers.get("authorization");
  if (authHeader && authHeader.toLowerCase().startsWith("bearer ")) {
    const bearer = authHeader.slice(7).trim();
    if (bearer) return bearer;
  }
  return req.cookies.get(AUTH_COOKIE_NAME)?.value ?? null;
}

export async function requireAdminApi(
  req: NextRequest
): Promise<{ session: AdminJwtPayload } | { errorResponse: NextResponse }> {
  const token = extractTokenFromRequest(req);
  if (!token) {
    return {
      errorResponse: NextResponse.json({ error: "Authentication required" }, { status: 401 }),
    };
  }
  const session = await verifyAdminToken(token);
  if (!session) {
    return {
      errorResponse: NextResponse.json({ error: "Invalid or expired session token" }, { status: 401 }),
    };
  }
  return { session };
}

export async function getServerAdminSession(): Promise<AdminJwtPayload | null> {
  const store = await cookies();
  const token = store.get(AUTH_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyAdminToken(token);
}

export function isHttpsRequest(req?: NextRequest): boolean {
  if (process.env.FORCE_SECURE_COOKIE === "true") return true;
  if (!req) return process.env.VERCEL === "1";
  const proto = req.headers.get("x-forwarded-proto");
  if (proto) return proto.split(",")[0].trim() === "https";
  return req.nextUrl.protocol === "https:";
}

export function setAuthCookie(res: NextResponse, token: string, req?: NextRequest): void {
  res.cookies.set(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttpsRequest(req),
    path: "/",
    maxAge: TOKEN_TTL_SECONDS,
  });
}

export function clearAuthCookie(res: NextResponse, req?: NextRequest): void {
  res.cookies.set(AUTH_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttpsRequest(req),
    path: "/",
    maxAge: 0,
  });
}

// Simple sliding-window rate limiter for login attempts (per IP)
const loginAttempts = new Map<string, number[]>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_LOGIN_ATTEMPTS = 12;

export function checkLoginRateLimit(key: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const history = (loginAttempts.get(key) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (history.length >= MAX_LOGIN_ATTEMPTS) {
    const retryAfterSec = Math.ceil((RATE_WINDOW_MS - (now - history[0])) / 1000);
    return { allowed: false, retryAfterSec };
  }
  history.push(now);
  loginAttempts.set(key, history);
  return { allowed: true, retryAfterSec: 0 };
}

export function resetLoginRateLimit(key: string): void {
  loginAttempts.delete(key);
}
