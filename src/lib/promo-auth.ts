import crypto from "crypto";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";

export const PROMO_SESSION_COOKIE = "kelokra_promo_session";

const FALLBACK_SECRET = crypto
  .createHash("sha256")
  .update("kelokra-promo-cms-signing-key-v1")
  .digest("hex");

function getSigningSecret(): string {
  return (
    process.env.AUTH_SECRET ||
    process.env.PROMO_AUTH_SECRET ||
    FALLBACK_SECRET
  );
}

export interface PromoSessionPayload {
  adminId: string;
  username: string;
  name: string;
  role: "SUPER_ADMIN" | "EDITOR";
  issuedAt: string;
  exp: number;
}

export function signPromoSession(payload: PromoSessionPayload): string {
  const data = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(data)
    .digest("base64url");
  return `${data}.${sig}`;
}

export function verifyPromoSession(
  token: string | undefined
): PromoSessionPayload | null {
  if (!token || !token.includes(".")) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [data, sig] = parts;

  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(data)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(data, "base64url").toString("utf8")
    ) as PromoSessionPayload;
    if (!parsed.exp || Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function getPromoSessionFromRequest(
  req: NextRequest
): PromoSessionPayload | null {
  const token = req.cookies.get(PROMO_SESSION_COOKIE)?.value;
  return verifyPromoSession(token);
}

export async function getPromoSessionFromCookies(): Promise<PromoSessionPayload | null> {
  const store = await cookies();
  const token = store.get(PROMO_SESSION_COOKIE)?.value;
  return verifyPromoSession(token);
}

export function verifyEnvSuperAdmin(username: string, password: string): boolean {
  const expectedUser = (
    process.env.PROMO_ADMIN_USERNAME ||
    process.env.SUPER_ADMIN_USERNAME ||
    "superadmin"
  )
    .trim()
    .toLowerCase();
  const expectedPass =
    process.env.PROMO_ADMIN_PASSWORD ||
    process.env.SUPER_ADMIN_PASSWORD ||
    "234575";

  const userMatch = username.trim().toLowerCase() === expectedUser;
  const a = crypto.createHash("sha256").update(password).digest();
  const b = crypto.createHash("sha256").update(expectedPass).digest();
  return userMatch && crypto.timingSafeEqual(a, b);
}

export function hashPasswordServer(
  password: string,
  salt?: string
): { passwordHash: string; passwordSalt: string } {
  const usedSalt = salt || crypto.randomBytes(16).toString("hex");
  const passwordHash = crypto
    .createHash("sha256")
    .update(`${usedSalt}:${password}`)
    .digest("hex");
  return { passwordHash, passwordSalt: usedSalt };
}

export function verifyPasswordServer(
  password: string,
  storedHash: string,
  salt: string
): boolean {
  if (!storedHash || !salt) return false;
  const computed = crypto
    .createHash("sha256")
    .update(`${salt}:${password}`)
    .digest("hex");
  const a = Buffer.from(computed, "utf8");
  const b = Buffer.from(storedHash, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
