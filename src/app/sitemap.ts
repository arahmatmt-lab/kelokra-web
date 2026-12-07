import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.kelokra.web.id"
  ).replace(/\/+$/, "");
  const routes = [
    "",
    "/produk/pos",
    "/produk/wash",
    "/produk/stay",
    "/harga",
    "/tentang",
    "/galeri",
    "/testimoni",
    "/kontak",
  ];
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
