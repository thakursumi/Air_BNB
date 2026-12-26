import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site-data";

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  ogImage?: { url: string; alt: string },
): Metadata {
  const fullTitle = title + " | Manishree Residency";
  const image = ogImage ?? {
    url: "/images/social/og-manishree.jpg",
    alt: "Manishree Residency — a private ground-floor residence in Lucknow",
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      title: fullTitle,
      description,
      url: SITE_URL + path,
      images: [{ url: image.url, width: 1200, height: 630, alt: image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
  };
}
