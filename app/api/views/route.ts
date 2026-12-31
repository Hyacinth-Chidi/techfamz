import { VIEWS_TIME_ZONE } from "@/lib/daily-views";
import { prisma } from "@/lib/prisma";
import { localDay } from "@/lib/writer/schedule";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { slug } = body;

    if (!slug || typeof slug !== "string") {
      return NextResponse.json({ error: "Slug is required" }, { status: 400 });
    }

    // Counts the view twice in one step: in the total of the post, and on today's date.
    // Raw SQL on purpose: prisma.post.update() would also bump @updatedAt, and updatedAt
    // feeds dateModified (JSON-LD) and the sitemap lastmod, which must change only on real edits.
    const counted = await prisma.$executeRaw`
      WITH "seen" AS (UPDATE "Post" SET "views" = "views" + 1 WHERE "slug" = ${slug} RETURNING "id")
      INSERT INTO "PostDay" ("postId", "day", "views") SELECT "id", ${localDay(new Date(), VIEWS_TIME_ZONE)}::date, 1 FROM "seen"
      ON CONFLICT ("postId", "day") DO UPDATE SET "views" = "PostDay"."views" + 1`;

    if (counted === 0) {
      return NextResponse.json({ success: false }, { status: 404 });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Failed to increment view:", error);
    // Don't expose database errors to public clients for tracking routes
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
