import type { MetadataRoute } from "next";

import { blogPosts } from "@/data/blog";
import { productById } from "@/data/catalog";
import { toIsoDate } from "@/lib/dates";
import { absoluteUrl } from "@/lib/site";

// Product ids whose page canonicalises to another product URL (see products/[id]/page.tsx).
const NON_CANONICAL_PRODUCT_IDS = new Set(["h1"]);

export default function sitemap(): MetadataRoute.Sitemap {
  // lastModified is only emitted where a real date exists; changefreq and priority are ignored by Google.
  const staticPages: MetadataRoute.Sitemap = ["/", "/shop", "/about", "/contact", "/rent", "/resell", "/blog"].map(
    (path) => ({ url: absoluteUrl(path) }),
  );

  const blogPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: toIsoDate(post.date),
  }));

  const productPages: MetadataRoute.Sitemap = Object.keys(productById)
    .filter((id) => !NON_CANONICAL_PRODUCT_IDS.has(id))
    .map((id) => ({ url: absoluteUrl(`/products/${id}`) }));

  return [...staticPages, ...blogPages, ...productPages];
}
