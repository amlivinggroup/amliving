import { cookies } from "next/headers";

const COOKIE_NAME = "am_admin_session";

/**
 * Phase 1 lightweight admin auth. A single shared admin login backed by
 * ADMIN_EMAIL / ADMIN_PASSWORD_HASH env vars, with a signed session cookie.
 * Uses the Web Crypto API (not Node's `crypto` module) so this file can be
 * safely imported from both the login API route (Node runtime) and
 * middleware.ts (Edge runtime) without a "Node.js module in Edge Runtime"
 * build warning.
 *
 * Phase 3 note: replace with NextAuth + the AdminUser / User tables and
 * proper role-based access once client portals are introduced.
 */

async function hmac(message: string, secret: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return Array.from(new Uint8Array(signature))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function createSessionToken(email: string): Promise<string> {
  const secret = process.env.ADMIN_SESSION_SECRET || "dev-secret-change-me";
  const payload = `${email}.${Date.now()}`;
  const signature = await hmac(payload, secret);
  return Buffer.from(`${payload}.${signature}`).toString("base64");
}

export async function verifySessionToken(token: string): Promise<boolean> {
  try {
    const secret = process.env.ADMIN_SESSION_SECRET || "dev-secret-change-me";
    const decoded = Buffer.from(token, "base64").toString("utf-8");
    const [email, timestamp, signature] = decoded.split(".");
    const expected = await hmac(`${email}.${timestamp}`, secret);
    return signature === expected;
  } catch {
    return false;
  }
}

export async function getAdminSession() {
  const token = cookies().get(COOKIE_NAME)?.value;
  if (!token) return null;
  return (await verifySessionToken(token)) ? token : null;
}

export const ADMIN_COOKIE_NAME = COOKIE_NAME;
