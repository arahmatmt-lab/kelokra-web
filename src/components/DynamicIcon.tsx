"use client";

import React from "react";
import {
  Cloud,
  ShieldCheck,
  Printer,
  QrCode,
  LayoutDashboard,
  ShoppingCart,
  Package,
  Boxes,
  Truck,
  BarChart3,
  Wallet,
  UserCog,
  Sparkles,
  CheckCircle2,
  Zap,
  Smartphone,
  Building2,
  Globe,
} from "lucide-react";

const ICON_MAP = {
  Cloud,
  ShieldCheck,
  Printer,
  QrCode,
  LayoutDashboard,
  ShoppingCart,
  Package,
  Boxes,
  Truck,
  BarChart3,
  Wallet,
  UserCog,
  Sparkles,
  CheckCircle2,
  Zap,
  Smartphone,
  Building2,
  Globe,
};

export const AVAILABLE_ICON_NAMES = Object.keys(ICON_MAP);

export function DynamicIcon({
  name,
  className = "w-5 h-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name as keyof typeof ICON_MAP] || Sparkles;
  return <Icon className={className} />;
}
