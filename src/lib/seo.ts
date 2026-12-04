import type { Metadata } from "next";
import { SITE_NAME } from "./site";

const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Premium jewellery websites & Apps, starting at ₹4,999 - SparkBeta Tech",
};

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
}

/** Canonical, Open Graph and Twitter tags (with the shared 1200x630 image) for an inner page. */
export function pageMeta({ title, description, path, type = "website", publishedTime }: PageMetaInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "en_IN",
      siteName: SITE_NAME,
      title,
      description,
      url: path,
      images: [OG_IMAGE],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}
