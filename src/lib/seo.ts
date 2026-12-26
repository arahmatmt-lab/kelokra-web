import type { Metadata } from "next";
import type { FaqItem } from "@/types/promo";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.kelokra.web.id"
).replace(/\/+$/, "");

export const DEFAULT_OG_IMAGE = "/og-image.png";

export function absoluteUrl(path: string = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? SITE_URL : `${SITE_URL}${normalized}`;
}

export function buildPageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  keywords,
  ogImage = DEFAULT_OG_IMAGE,
}: {
  title?: string;
  absoluteTitle?: string;
  description: string;
  path: string;
  keywords?: string;
  ogImage?: string;
}): Metadata {
  const canonicalPath = path === "" ? "/" : path.startsWith("/") ? path : `/${path}`;
  const fullUrl = absoluteUrl(canonicalPath);
  const resolvedTitle = absoluteTitle || title || "KELOKRA";
  const resolvedImage = ogImage.startsWith("http")
    ? ogImage
    : ogImage.startsWith("/")
    ? ogImage
    : `/${ogImage}`;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "website",
      locale: "id_ID",
      url: fullUrl,
      siteName: "KELOKRA",
      title: resolvedTitle,
      description,
      images: [
        {
          url: resolvedImage,
          width: 1200,
          height: 630,
          alt: `${resolvedTitle} — KELOKRA`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: [resolvedImage],
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildSoftwareJsonLd({
  name,
  description,
  path,
  url,
  price,
  priceValidUntil = "2027-12-31",
  featureList,
}: {
  name: string;
  description: string;
  path: string;
  url?: string;
  price: number;
  priceValidUntil?: string;
  featureList?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web Browser, Android, iOS, Windows, macOS",
    inLanguage: "id-ID",
    description,
    url: url || absoluteUrl(path),
    image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
    publisher: {
      "@type": "Organization",
      name: "KELOKRA",
      url: SITE_URL,
    },
    offers: {
      "@type": "Offer",
      price: String(price),
      priceCurrency: "IDR",
      availability: "https://schema.org/InStock",
      priceValidUntil,
      url: absoluteUrl("/harga"),
    },
    ...(featureList && featureList.length > 0 ? { featureList } : {}),
  };
}

export function buildServiceJsonLd({
  name,
  description,
  path,
  lowPrice,
  serviceType = "Pembuatan Website",
}: {
  name: string;
  description: string;
  path: string;
  lowPrice: number;
  serviceType?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    url: absoluteUrl(path),
    image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
    areaServed: "ID",
    provider: {
      "@type": "Organization",
      name: "KELOKRA",
      url: SITE_URL,
    },
    offers: {
      "@type": "AggregateOffer",
      lowPrice: String(lowPrice),
      priceCurrency: "IDR",
      offerCount: "3",
      availability: "https://schema.org/InStock",
      url: absoluteUrl(path),
    },
  };
}

export function buildFaqJsonLd(faqs: FaqItem[]) {
  const visible = faqs.filter((f) => f.visible && f.question && f.answer);
  if (visible.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: visible.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
