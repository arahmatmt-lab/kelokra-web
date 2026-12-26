import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { getPublicCmsContent } from "@/lib/promo-db";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo";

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
  const defaultTitle =
    cms.seo.metaTitle || `${cms.site.siteName} — ${cms.site.tagline}`;
  const ogImg =
    !cms.seo.ogImageUrl || cms.seo.ogImageUrl === "/kelokra-logo.png"
      ? DEFAULT_OG_IMAGE
      : cms.seo.ogImageUrl;
  const googleVerification =
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: defaultTitle,
      template: "%s | KELOKRA",
    },
    description: cms.seo.metaDescription,
    keywords: cms.seo.keywords,
    authors: [{ name: "KELOKRA", url: SITE_URL }],
    creator: "KELOKRA",
    publisher: "KELOKRA",
    category: "Business Software",
    manifest: "/manifest.json",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    ...(googleVerification
      ? { verification: { google: googleVerification } }
      : {}),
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
      title: defaultTitle,
      description: cms.seo.metaDescription,
      images: [
        {
          url: ogImg,
          width: 1200,
          height: 630,
          alt: "KELOKRA — POS, WASH, STAY & Jasa Pembuatan Website (WEB)",
        },
      ],
      type: "website",
      locale: "id_ID",
    },
    twitter: {
      card: "summary_large_image",
      title: defaultTitle,
      description: cms.seo.metaDescription,
      images: [ogImg],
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

  const waDigits = (cms.whatsapp.phoneDigits || "6285764067575").replace(
    /\D/g,
    ""
  );
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "KELOKRA",
        alternateName: [
          "KELOKRA POS",
          "KELOKRA WASH",
          "KELOKRA STAY",
          "KELOKRA WEB",
        ],
        url: SITE_URL,
        description: cms.seo.metaDescription,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/icon-512.png`,
          width: 512,
          height: 512,
        },
        email: cms.site.contactEmail || "kelokra@gmail.com",
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            telephone: waDigits ? `+${waDigits}` : "+6285764067575",
            email: cms.site.contactEmail || "kelokra@gmail.com",
            areaServed: "ID",
            availableLanguage: ["Indonesian"],
          },
        ],
        sameAs: [
          cms.site.socialInstagram || "https://instagram.com/kelokra.web.id",
          cms.site.socialTiktok,
          cms.site.socialYoutube,
        ].filter(Boolean),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "KELOKRA",
        url: SITE_URL,
        inLanguage: "id-ID",
        description: cms.seo.metaDescription,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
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
