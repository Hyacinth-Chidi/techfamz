/** What search engines read about the company, its services and its products (https://schema.org). */
import { SITE_URL } from "./site.ts";

/** For a <script> in the page: without "<" no text can end the script. */
export const jsonForPage = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");

const ORGANIZATION = { "@id": `${SITE_URL}/#organization` };
const absolute = (path: string) => (path.startsWith("/") ? `${SITE_URL}${path}` : path);

/** The way to a page, such as Services > Mobile app development. */
const breadcrumbs = (steps: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: steps.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${path}` })),
});

export function serviceData(s: { slug: string; name: string; line: string }) {
  const service = {
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    description: s.line,
    url: `${SITE_URL}/services/${s.slug}`,
    provider: ORGANIZATION,
    areaServed: ["Nigeria", "Africa"],
  };
  return { "@context": "https://schema.org", "@graph": [service, breadcrumbs([["Services", "/services"], [s.name, `/services/${s.slug}`]])] as const };
}

const TYPES: Record<string, string> = { "Mobile app": "MobileApplication", "Web application": "WebApplication", Website: "WebSite" };

export function productData(p: { slug: string; name: string; about: string; kind: string; url: string; icon: string; pictures: string[]; status: string }) {
  const image = p.icon || p.pictures[0];
  const product: Record<string, unknown> = {
    "@type": TYPES[p.kind] ?? "SoftwareApplication",
    name: p.name,
    description: p.about,
    url: `${SITE_URL}/products/${p.slug}`,
    ...(image && { image: absolute(image) }),
    ...(p.url && { sameAs: p.url }),
    ...(p.url.startsWith("https://play.google.com/") && { operatingSystem: "Android" }),
    publisher: ORGANIZATION,
  };
  return { "@context": "https://schema.org", "@graph": [product, breadcrumbs([["Products", "/products"], [p.name, `/products/${p.slug}`]])] as const };
}

/** The company itself, on every page. */
export const organizationData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  ...ORGANIZATION,
  name: "Techfamz Limited",
  alternateName: "Techfamz",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description:
    "Techfamz is a software development company in Nigeria. We engineer custom software, websites, web applications, mobile apps and AI solutions for businesses, and operate software products of our own.",
  foundingDate: "2024",
  email: "contact@techfamz.com",
  areaServed: ["Nigeria", "Africa"],
  sameAs: ["https://twitter.com/techfamz", "https://linkedin.com/company/techfamz", "https://github.com/techfamz", "https://chat.whatsapp.com/KLihH50meiH8XxvjGsS1cf"],
  contactPoint: { "@type": "ContactPoint", contactType: "sales", email: "contact@techfamz.com", url: `${SITE_URL}/contact` },
};
