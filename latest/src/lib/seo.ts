import type { Metadata } from "next";

import { absoluteUrl, SITE_URL } from "@/lib/site";

export const SITE_NAME = "RoboCollective.ai";
export const DEFAULT_OG_IMAGE = {
  url: "/assets/hero-lunar-year.webp",
  width: 960,
  height: 540,
  alt: "RoboCollective.ai robots",
};

export const ORGANIZATION_ID = absoluteUrl("/#organization");
export const WEBSITE_ID = absoluteUrl("/#website");

export { toIsoDate } from "@/lib/dates";

export function breadcrumbList(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/assets/logo-dark.png"),
        width: 512,
        height: 513,
      },
      description:
        "Buy, rent and resell robots from trusted makers worldwide, professionally delivered, set up and supported.",
      foundingDate: "2024",
      founder: { "@type": "Person", name: "John Hazlewood" },
      parentOrganization: {
        "@type": "Organization",
        name: "FloLabs Innovations Group",
        url: "https://www.flolabsinnovations.com/",
      },
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "en",
      publisher: { "@id": ORGANIZATION_ID },
    },
  ],
};

type PageMetadataInput = {
  /** Page title without the brand suffix; the root layout template appends it. */
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  images?: { url: string; alt?: string; width?: number; height?: number }[];
  publishedTime?: string;
  /** Overrides the canonical path when the page duplicates another URL. */
  canonicalPath?: string;
  /** Use the title as-is (no brand suffix) for the home page. */
  absoluteTitle?: boolean;
};

/** Per-page metadata: unique title and description, self-referencing canonical, Open Graph and Twitter tags. */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  images,
  publishedTime,
  canonicalPath,
  absoluteTitle = false,
}: PageMetadataInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const ogImages = images && images.length > 0 ? images : [DEFAULT_OG_IMAGE];
  const canonical = canonicalPath ?? path;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical },
    openGraph: {
      type,
      siteName: SITE_NAME,
      locale: "en_US",
      url: canonical,
      title: fullTitle,
      description,
      images: ogImages,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ogImages.map((image) => image.url),
    },
  };
}
