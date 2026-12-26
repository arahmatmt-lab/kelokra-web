import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.kelokra.web.id"
  ).replace(/\/+$/, "");
  const routes: {
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }[] = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/produk/pos", changeFrequency: "weekly", priority: 0.9 },
    { path: "/produk/wash", changeFrequency: "weekly", priority: 0.9 },
    { path: "/produk/stay", changeFrequency: "weekly", priority: 0.9 },
    { path: "/produk/web", changeFrequency: "weekly", priority: 0.9 },
    { path: "/harga", changeFrequency: "weekly", priority: 0.9 },
    { path: "/tentang", changeFrequency: "monthly", priority: 0.7 },
    { path: "/galeri", changeFrequency: "monthly", priority: 0.7 },
    { path: "/testimoni", changeFrequency: "monthly", priority: 0.7 },
    { path: "/kontak", changeFrequency: "monthly", priority: 0.8 },
  ];
  const now = new Date();
  return routes.map((r) => ({
    url: `${baseUrl}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
