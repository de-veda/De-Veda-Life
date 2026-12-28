import type { MetadataRoute } from "next";
import { SITE } from "@/lib/seo";

/** Everything may be crawled. Checkout and orders carry their own noindex, which a crawler has to be able to read. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE}/sitemap.xml` };
}
