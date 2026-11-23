import React from "react";
import { redirect } from "next/navigation";
import { getPromoSessionFromCookies } from "@/lib/promo-auth";
import { AdminLoginClient } from "@/components/admin/AdminLoginClient";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const session = await getPromoSessionFromCookies();
  if (session) {
    redirect("/admin");
  }
  return <AdminLoginClient />;
}
