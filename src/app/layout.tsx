import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { getPublicCmsContent } from "@/lib/promo-db";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.kelokra.web.id"
).replace(/\/+$/, "");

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
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: "/",
    },
    title: cms.seo.metaTitle || `${cms.site.siteName} — ${cms.site.tagline}`,
    description: cms.seo.metaDescription,
    keywords: cms.seo.keywords,
    manifest: "/manifest.json",
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
        { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
        { url: "/icon-144.png", sizes: "144x144", type: "image/png" },
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      shortcut: "/favicon.ico",
      apple: [
        {
          url: "/apple-touch-icon.png",
          sizes: "180x180",
          type: "image/png",
        },
      ],
    },
    openGraph: {
      url: SITE_URL,
      siteName: "KELOKRA",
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
  viewportFit: "cover",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cms = await getPublicCmsContent();
  const fontClass =
    cms.site.fontFamily === "Inter" ? inter.className : plusJakarta.className;

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "KELOKRA",
        url: SITE_URL,
        logo: `${SITE_URL}/icon-512.png`,
        sameAs: [
          cms.site.socialInstagram || "https://instagram.com/kelokra.web.id",
        ].filter(Boolean),
      },
      {
        "@type": "WebSite",
        name: "KELOKRA",
        url: SITE_URL,
      },
    ],
  };

  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body
        className={`${fontClass} min-h-screen bg-white text-[#0F2933] dark:bg-[#091B22] dark:text-slate-100 antialiased transition-colors`}
      >
        {children}
      </body>
    </html>
  );
}
