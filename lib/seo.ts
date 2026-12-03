import type { Metadata } from "next";
import { site } from "./site";

/** Serialize JSON-LD safely for a <script> tag (escapes "<" so content can't close the tag). */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Roughly what Google shows of a title before truncating it. */
export const TITLE_MAX = 60;
const SUFFIX = ` | ${site.name}`;

/** The first candidate title that fits in a search result (falls back to the last one). */
export function fitTitle(...candidates: string[]): string {
  return candidates.find((c) => c.length <= TITLE_MAX) ?? candidates[candidates.length - 1];
}

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  /** "article" for editorial content (guides, reviews); defaults to "website" */
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  keywords?: string[];
  image?: { url: string; alt: string };
  section?: string;
}

export function pageMetadata({ title, description, path, noindex, type = "website", publishedTime, modifiedTime, keywords, image, section }: PageMetaInput): Metadata {
  const images = image ? [{ url: image.url, alt: image.alt, width: 1800, height: 1013 }] : undefined;
  return {
    // Add "| GetStackVerdict" only when the full title still fits; otherwise the keyword-rich part would be cut off
    title: title.length + SUFFIX.length <= TITLE_MAX ? title : { absolute: title },
    description,
    keywords,
    alternates: { canonical: path },
    openGraph:
      type === "article"
        ? { title, description, url: path, siteName: site.name, type: "article", locale: "en_US", publishedTime, modifiedTime, section, tags: keywords, images }
        : { title, description, url: path, siteName: site.name, type: "website", locale: "en_US", images },
    twitter: { card: "summary_large_image", title, description, images: image ? [image.url] : undefined },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  };
}
