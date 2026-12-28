import type { MetadataRoute } from "next";
import { abs, PAGES } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({ url: abs(p.path), lastModified: p.updated, images: p.images?.map(abs) }));
}
