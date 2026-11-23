import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  PROMO_SESSION_COOKIE,
  signPromoSession,
  verifyEnvSuperAdmin,
  verifyPasswordServer,
} from "@/lib/promo-auth";
import {
  appendActivityLog,
  findDbAdminByUsername,
  updateAdminLastLogin,
} from "@/lib/promo-db";

export const runtime = "nodejs";

const attempts = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const item = attempts.get(ip);
  if (!item || now > item.resetAt) {
    attempts.set(ip, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (item.count >= 20) return false;
  item.count += 1;
  return true;
}

function nowStamp(): string {
  const d = new Date();
  return `${d.toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta" })} ${d.toLocaleTimeString("id-ID", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })}`;
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Terlalu banyak percobaan login. Tunggu 1 menit." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const username = typeof body.username === "string" ? body.username.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!username || !password) {
      return NextResponse.json(
        { error: "Username dan kata sandi wajib diisi." },
        { status: 400 }
      );
    }

    let authAdmin: {
      adminId: string;
      username: string;
      name: string;
      role: "SUPER_ADMIN" | "EDITOR";
    } | null = null;

    if (verifyEnvSuperAdmin(username, password)) {
      authAdmin = {
        adminId: "env-super-admin",
        username,
        name: "Super Admin Utama",
        role: "SUPER_ADMIN",
      };
    } else {
      const dbAdmin = await findDbAdminByUsername(username);
      if (dbAdmin) {
        if (!dbAdmin.active) {
          return NextResponse.json(
            { error: "Akun pengelola ini sedang dinonaktifkan." },
            { status: 403 }
          );
        }
        if (verifyPasswordServer(password, dbAdmin.passwordHash, dbAdmin.passwordSalt)) {
          authAdmin = {
            adminId: dbAdmin.id,
            username: dbAdmin.username,
            name: dbAdmin.name,
            role: dbAdmin.role,
          };
          await updateAdminLastLogin(dbAdmin.id, nowStamp()).catch(() => {});
        }
      }
    }

    if (!authAdmin) {
      return NextResponse.json(
        { error: "Username atau kata sandi pengelola salah." },
        { status: 401 }
      );
    }

    const issuedAt = new Date().toISOString();
    const token = signPromoSession({
      ...authAdmin,
      issuedAt,
      exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
    });

    await appendActivityLog({
      id: `log-${crypto.randomUUID().slice(0, 8)}`,
      timestamp: nowStamp(),
      actor: authAdmin.name,
      action: "ADMIN_LOGIN",
      module: "Auth",
      details: `Login berhasil ke Dashboard CMS (@${authAdmin.username}).`,
    }).catch(() => {});

    const res = NextResponse.json({ success: true, admin: authAdmin });
    res.cookies.set(PROMO_SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch (err) {
    console.error("Admin login error:", err);
    return NextResponse.json(
      { error: "Gagal memproses login admin." },
      { status: 500 }
    );
  }
}
