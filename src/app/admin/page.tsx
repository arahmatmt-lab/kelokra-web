import React from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getPromoSessionFromCookies } from "@/lib/promo-auth";
import { getFullAdminState, isPromoCloudConfigured } from "@/lib/promo-db";
import { AdminCmsDashboard } from "@/components/admin/AdminCmsDashboard";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Admin CMS",
  robots: { index: false, follow: false },
};

export default async function AdminDashboardPage() {
  const session = await getPromoSessionFromCookies();
  if (!session) {
    redirect("/admin/login");
  }

  const initialState = await getFullAdminState();
  const cloudConfigured = isPromoCloudConfigured();

  return (
    <AdminCmsDashboard
      session={session}
      initialState={initialState}
      cloudConfigured={cloudConfigured}
    />
  );
}
