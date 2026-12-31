import { NotFoundEntry } from "@/components/admin/catalog/EntryFrame";
import { ServiceForm } from "@/components/admin/catalog/ServiceForm";
import type { ServiceInput } from "@/lib/catalog/input";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Edit service | Admin Dashboard" };
export const dynamic = "force-dynamic";

const EMPTY: ServiceInput = { name: "", line: "", audience: "", about: "", delivers: "", proof: "", art: "custom", status: "hidden" };

export default async function EditServicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (id === "new") return <ServiceForm id="new" slug={null} initial={EMPTY} />;
  const service = await prisma.service.findUnique({ where: { id } });
  if (!service) return <NotFoundEntry what="Service" list={{ href: "/admin/services", label: "Back to services" }} />;
  const { name, line, audience, about, delivers, proof, art, status, slug } = service;
  return <ServiceForm id={id} slug={slug} initial={{ name, line, audience, about, delivers, proof, art, status }} />;
}
