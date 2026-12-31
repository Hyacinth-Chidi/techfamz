import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";

/** Saving in the admin clears everything with this tag. */
export const CATALOG_TAG = "catalog";

const visible = { where: { status: { not: "hidden" } }, orderBy: [{ position: "asc" as const }, { createdAt: "asc" as const }] };

/** Everything visitors may see. Remembered for 5 minutes, because the footer of every page needs it. */
const load = unstable_cache(
  async () => {
    const [services, products] = await Promise.all([
      prisma.service.findMany({ ...visible, omit: { createdAt: true, position: true, status: true } }),
      prisma.product.findMany({ ...visible, omit: { createdAt: true, position: true } }),
    ]);
    // The cache keeps text, so the dates become text here and not later by surprise
    const dated = <T extends { updatedAt: Date }>(row: T) => ({ ...row, updatedAt: row.updatedAt.toISOString() });
    return { services: services.map(dated), products: products.map(dated) };
  },
  ["catalog"],
  { revalidate: 300, tags: [CATALOG_TAG] }
);

export type Catalog = Awaited<ReturnType<typeof load>>;
export type PublicService = Catalog["services"][number];
export type PublicProduct = Catalog["products"][number];

/** For pages that also work without the lists: if the database does not answer, they are empty. */
export async function getCatalog(): Promise<Catalog> {
  try {
    return await load();
  } catch (error) {
    console.error("Could not load services and products:", error);
    return { services: [], products: [] };
  }
}

/** For the page of one entry. It fails when the database does, because "not found" would tell Google to drop the page. */
export const findService = async (slug: string) => (await load()).services.find((s) => s.slug === slug);
export const findProduct = async (slug: string) => (await load()).products.find((p) => p.slug === slug);
