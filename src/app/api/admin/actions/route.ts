import crypto from "crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import {
  getPromoSessionFromRequest,
  hashPasswordServer,
} from "@/lib/promo-auth";
import {
  appendActivityLog,
  createAdminAccount,
  deleteAdminAccount,
  deleteContactMessage,
  saveCmsContent,
  toggleAdminActive,
  updateContactStatus,
} from "@/lib/promo-db";
import type { ContactMessage, PromoCmsContent } from "@/types/promo";

export const runtime = "nodejs";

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
  const session = getPromoSessionFromRequest(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const action = typeof body.action === "string" ? body.action : "";

    switch (action) {
      case "update_message_status": {
        const id = String(body.id || "");
        const status = body.status as ContactMessage["status"];
        if (!id || !["BARU", "DIPROSES", "SELESAI"].includes(status)) {
          return NextResponse.json({ error: "Parameter tidak valid." }, { status: 400 });
        }
        await updateContactStatus(id, status);
        await appendActivityLog({
          id: `log-${crypto.randomUUID().slice(0, 8)}`,
          timestamp: nowStamp(),
          actor: session.name,
          action: "CONTACT_STATUS_UPDATED",
          module: "Pesan Masuk",
          details: `Status pesan ${id} diubah menjadi ${status}.`,
        }).catch(() => {});
        return NextResponse.json({ success: true });
      }

      case "delete_message": {
        const id = String(body.id || "");
        if (!id) {
          return NextResponse.json({ error: "ID pesan wajib diisi." }, { status: 400 });
        }
        await deleteContactMessage(id);
        await appendActivityLog({
          id: `log-${crypto.randomUUID().slice(0, 8)}`,
          timestamp: nowStamp(),
          actor: session.name,
          action: "CONTACT_DELETED",
          module: "Pesan Masuk",
          details: `Pesan kontak ${id} dihapus.`,
        }).catch(() => {});
        return NextResponse.json({ success: true });
      }

      case "create_admin": {
        if (session.role !== "SUPER_ADMIN") {
          return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }
        const name = String(body.name || "").trim();
        const username = String(body.username || "").trim().toLowerCase();
        const password = String(body.password || "");
        const role = body.role === "SUPER_ADMIN" ? "SUPER_ADMIN" : "EDITOR";

        if (!name || !username || password.length < 6) {
          return NextResponse.json(
            { error: "Nama, username, dan kata sandi (min. 6 karakter) wajib diisi." },
            { status: 400 }
          );
        }

        const { passwordHash, passwordSalt } = hashPasswordServer(password);
        const newAdmin = {
          id: `adm-${crypto.randomUUID().slice(0, 8)}`,
          name,
          username,
          passwordHash,
          passwordSalt,
          role: role as "SUPER_ADMIN" | "EDITOR",
          active: true,
          lastLogin: "Belum pernah login",
          createdAt: new Date().toISOString(),
        };
        await createAdminAccount(newAdmin);
        await appendActivityLog({
          id: `log-${crypto.randomUUID().slice(0, 8)}`,
          timestamp: nowStamp(),
          actor: session.name,
          action: "ADMIN_CREATED",
          module: "Manajemen Admin",
          details: `Menambahkan akun pengelola @${username} (${role}).`,
        }).catch(() => {});

        return NextResponse.json({
          success: true,
          admin: { ...newAdmin, passwordHash: "", passwordSalt: "" },
        });
      }

      case "toggle_admin": {
        if (session.role !== "SUPER_ADMIN") {
          return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }
        const id = String(body.id || "");
        if (!id || id === session.adminId) {
          return NextResponse.json(
            { error: "Tidak dapat menonaktifkan akun Anda sendiri." },
            { status: 400 }
          );
        }
        await toggleAdminActive(id);
        await appendActivityLog({
          id: `log-${crypto.randomUUID().slice(0, 8)}`,
          timestamp: nowStamp(),
          actor: session.name,
          action: "ADMIN_STATUS_TOGGLED",
          module: "Manajemen Admin",
          details: `Mengubah status aktif akun admin ${id}.`,
        }).catch(() => {});
        return NextResponse.json({ success: true });
      }

      case "delete_admin": {
        if (session.role !== "SUPER_ADMIN") {
          return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }
        const id = String(body.id || "");
        if (!id || id === session.adminId) {
          return NextResponse.json(
            { error: "Tidak dapat menghapus akun yang sedang aktif." },
            { status: 400 }
          );
        }
        await deleteAdminAccount(id);
        await appendActivityLog({
          id: `log-${crypto.randomUUID().slice(0, 8)}`,
          timestamp: nowStamp(),
          actor: session.name,
          action: "ADMIN_DELETED",
          module: "Manajemen Admin",
          details: `Menghapus akun admin ${id}.`,
        }).catch(() => {});
        return NextResponse.json({ success: true });
      }

      case "restore_backup": {
        if (session.role !== "SUPER_ADMIN") {
          return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }
        const cms = body.cms as PromoCmsContent;
        if (!cms || typeof cms !== "object" || !cms.site || !cms.home) {
          return NextResponse.json(
            { error: "Format file backup CMS tidak valid." },
            { status: 400 }
          );
        }
        const saved = await saveCmsContent(cms);
        await appendActivityLog({
          id: `log-${crypto.randomUUID().slice(0, 8)}`,
          timestamp: nowStamp(),
          actor: session.name,
          action: "CMS_RESTORED",
          module: "Backup",
          details: `Memulihkan konten CMS dari file backup JSON.`,
        }).catch(() => {});
        revalidateTag("promo-cms");
        revalidatePath("/", "layout");
        return NextResponse.json({ success: true, cms: saved });
      }

      default:
        return NextResponse.json({ error: "Aksi tidak dikenal." }, { status: 400 });
    }
  } catch (err: unknown) {
    const msg =
      err instanceof Error && err.message.includes("unique")
        ? "Username sudah digunakan."
        : err instanceof Error
        ? err.message
        : "Gagal memproses aksi admin.";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
