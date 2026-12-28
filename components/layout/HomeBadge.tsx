"use client";

import { usePathname } from "next/navigation";

/**
 * The badge that keeps Techfamz's free listing on Twelve Tools (their terms: on the home page or in
 * the footer). It is on the home page only, so the site does not repeat an outside link on every
 * page, and "nofollow" tells Google that it is not a recommendation.
 */
export default function HomeBadge() {
  if (usePathname() !== "/") return null;
  return (
    <a href="https://twelve.tools" target="_blank" rel="nofollow noopener" className="inline-block shrink-0">
      {/* Their own file, so they can recognise it. next/image does not accept an SVG from another website. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="https://twelve.tools/badge3-white.svg" alt="Featured on Twelve Tools" width={148} height={40} loading="lazy" decoding="async" />
    </a>
  );
}
