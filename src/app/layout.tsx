import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { getPublicCmsContent } from "@/lib/promo-db";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getPublicCmsContent();
  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL || "https://kelokra.web.id"
    ),
    title: cms.seo.metaTitle || `${cms.site.siteName} — ${cms.site.tagline}`,
    description: cms.seo.metaDescription,
    keywords: cms.seo.keywords,
    icons: {
      icon: cms.site.faviconUrl || "/kelokra-k-logo.png",
    },
    openGraph: {
      title: cms.seo.metaTitle,
      description: cms.seo.metaDescription,
      images: cms.seo.ogImageUrl ? [cms.seo.ogImageUrl] : ["/kelokra-logo.png"],
      type: "website",
      locale: "id_ID",
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#10B981",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cms = await getPublicCmsContent();
  const fontClass =
    cms.site.fontFamily === "Inter" ? inter.className : plusJakarta.className;

  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${fontClass} min-h-screen bg-white text-[#0F2933] dark:bg-[#091B22] dark:text-slate-100 antialiased transition-colors`}
      >
        {children}
      </body>
    </html>
  );
}
