import { CatalogList } from "@/components/admin/catalog/CatalogList";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Products | Admin Dashboard" };
export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: [{ position: "asc" }, { createdAt: "asc" }],
    select: { id: true, name: true, kind: true, status: true, icon: true, featured: true },
  });
  return (
    <CatalogList
      kind="products"
      rows={products.map(({ kind, featured, icon, ...row }) => ({ ...row, about: featured && row.status !== "hidden" ? `${kind}, large on the home page` : kind, picture: { icon } }))}
    />
  );
}
