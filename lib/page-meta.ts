import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

/** The title, description and share card of a page. The template in app/layout.tsx adds "| Techfamz" to the title. */
export function pageMeta({ title, description, path, fullTitle }: { title: string; description: string; path: string; /** The title is complete, with the name of the company in it. */ fullTitle?: boolean }): Metadata {
  const shared = fullTitle ? title : `${title} | Techfamz`;
  return {
    title: fullTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { title: shared, description, url: `${SITE_URL}${path}`, siteName: "Techfamz", locale: "en_US", type: "website", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Techfamz" }] },
    twitter: { card: "summary_large_image", title: shared, description, images: ["/og-image.png"], creator: "@techfamz" },
  };
}
