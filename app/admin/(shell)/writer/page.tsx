import { getWriterDetails, getWriterOverview } from "@/app/admin/writer-actions";
import WriterClient from "./WriterClient";

export const metadata = {
  title: "AI Writer | Admin Dashboard",
};

export const dynamic = "force-dynamic";

export default async function AdminWriterPage() {
  const [overview, details] = await Promise.all([getWriterOverview(), getWriterDetails()]);
  return <WriterClient overview={overview} details={details} />;
}
