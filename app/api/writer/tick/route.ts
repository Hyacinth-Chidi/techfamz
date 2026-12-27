import { createHash, timingSafeEqual } from "node:crypto";
import { after, NextResponse } from "next/server";
import { tick } from "@/lib/writer/run";

/**
 * The same check as the server's own clock in instrumentation.ts, for a scheduler outside the site.
 * It answers at once and works afterwards:
 *   curl -X POST -H "Authorization: Bearer $WRITER_CRON_SECRET" https://www.techfamz.com/api/writer/tick
 */
export async function POST(request: Request) {
  const secret = process.env.WRITER_CRON_SECRET;
  const hash = (text: string) => createHash("sha256").update(text).digest();
  const given = request.headers.get("authorization") ?? "";
  if (!secret || !timingSafeEqual(hash(given), hash(`Bearer ${secret}`))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  after(() => tick().catch((error) => console.error("AI writer: the hourly call failed", error)));
  return NextResponse.json({ started: true }, { status: 202 });
}
