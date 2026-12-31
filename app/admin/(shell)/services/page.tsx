import { CatalogList } from "@/components/admin/catalog/CatalogList";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Services | Admin Dashboard" };
export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  const services = await prisma.service.findMany({ orderBy: [{ position: "asc" }, { createdAt: "asc" }], select: { id: true, name: true, line: true, status: true, art: true } });
  return <CatalogList kind="services" rows={services.map(({ line, art, ...row }) => ({ ...row, about: line, picture: { art } }))} />;
}
