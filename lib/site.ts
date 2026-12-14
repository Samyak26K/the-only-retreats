import type { Metadata } from "next";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const SITE_URL = (
  configuredSiteUrl || "https://www.theonlyretreats.com"
).replace(/\/+$/, "");

export const SITE_NAME = "The Only Retreats";

// TODO: Add official Instagram and other social profile URLs when available.
export const SITE_SAME_AS: string[] = [];

export function siteUrl(path = ""): string {
  return `${SITE_URL}${path.startsWith("/") || !path ? path : `/${path}`}`;
}

export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const url = siteUrl(path);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: "website",
      images: ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}

export function plainText(value: string | null | undefined): string {
  return (value ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export function seoDescription(
  value: string | null | undefined,
  fallback: string,
): string {
  const description = plainText(value) || fallback;
  if (description.length <= 155) return description;

  const clipped = description.slice(0, 155);
  const wordBoundary = clipped.lastIndexOf(" ");
  return `${clipped.slice(0, wordBoundary > 0 ? wordBoundary : 154).trimEnd()}…`;
}
