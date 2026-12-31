import { prisma } from "@/lib/prisma";
import EnquiriesClient from "./EnquiriesClient";

export const metadata = { title: "Enquiries | Admin Dashboard" };
export const dynamic = "force-dynamic";

export default async function EnquiriesPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const [{ id }, enquiries] = await Promise.all([searchParams, prisma.enquiry.findMany({ orderBy: { createdAt: "desc" } })]);
  return <EnquiriesClient enquiries={enquiries} openId={typeof id === "string" ? id : null} />;
}
