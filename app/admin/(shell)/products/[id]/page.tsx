import { NotFoundEntry } from "@/components/admin/catalog/EntryFrame";
import { ProductForm } from "@/components/admin/catalog/ProductForm";
import type { ProductInput } from "@/lib/catalog/input";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Edit product | Admin Dashboard" };
export const dynamic = "force-dynamic";

const EMPTY: ProductInput = {
  name: "", title: "", kind: "Web application", line: "", about: "", features: "", facts: "", url: "", linkText: "", icon: "", pictures: [], shape: "wide", featured: false, status: "hidden",
};

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (id === "new") return <ProductForm id="new" slug={null} initial={EMPTY} />;
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) return <NotFoundEntry what="Product" list={{ href: "/admin/products", label: "Back to products" }} />;
  const { name, title, kind, line, about, features, facts, url, linkText, icon, pictures, shape, featured, status, slug } = product;
  return <ProductForm id={id} slug={slug} initial={{ name, title, kind, line, about, features, facts, url, linkText, icon, pictures, shape, featured, status }} />;
}
