import { jsonForPage } from "@/lib/structured-data";

/** Facts for search engines. Visitors do not see them. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonForPage(data) }} />;
}
