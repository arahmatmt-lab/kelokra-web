import React from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getPromoSessionFromCookies } from "@/lib/promo-auth";
import { AdminLoginClient } from "@/components/admin/AdminLoginClient";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Login Admin",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const session = await getPromoSessionFromCookies();
  if (session) {
    redirect("/admin");
  }
  return <AdminLoginClient />;
}
