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

const MAX_TITLE_LENGTH = 60;
const MIN_DESCRIPTION_LENGTH = 70;
const MAX_DESCRIPTION_LENGTH = 160;

/**
 * Title for the <title> tag: when "Title | Brand" would run past ~60 characters,
 * use the part before a colon (e.g. a post's headline without its subtitle).
 */
export function metaTitle(title: string): string {
  const budget = MAX_TITLE_LENGTH - ` | ${SITE_NAME}`.length;
  if (title.length <= budget) return title;
  const head = title.split(":")[0].trim();
  return head.length > 0 && head.length <= budget ? head : title;
}

/**
 * Meta description for catalog items: very short blurbs are prefixed with the
 * product name and followed by its category, all of which the page already shows.
 */
export function productMetaDescription(name: string, description: string, categoryTitle: string): string {
  if (description.length >= MIN_DESCRIPTION_LENGTH) return description;
  const expanded = `${name}: ${description} Shop ${categoryTitle} at ${SITE_NAME}.`;
  return expanded.length <= MAX_DESCRIPTION_LENGTH ? expanded : description;
}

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
