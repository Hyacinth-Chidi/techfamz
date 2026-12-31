import { after, NextRequest, NextResponse } from "next/server";
import { EnquiryEmail } from "@/components/emails/EnquiryEmail";
import { checkEnquiry, createLimiter, type EnquiryInput } from "@/lib/catalog/enquiry";
import { prisma } from "@/lib/prisma";
import { resend } from "@/lib/resend";
import { CONTACT_EMAIL, SITE_URL } from "@/lib/site";

const allow = createLimiter(5, 60 * 60 * 1000);
const MOST_BYTES = 50_000;

/** Tells the owner that somebody wrote. The enquiry is already saved, so a failed email loses nothing. */
async function sendNotice(enquiry: EnquiryInput) {
  if (!resend) return;
  try {
    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || "Techfamz <no-reply@techfamz.com>",
      to: [CONTACT_EMAIL],
      // Answering the email answers the client
      replyTo: enquiry.contact.includes("@") ? enquiry.contact : undefined,
      subject: `New enquiry from ${enquiry.name.replace(/\s+/g, " ")}`,
      react: EnquiryEmail({ enquiry, adminUrl: `${process.env.NEXTAUTH_URL || SITE_URL}/admin/enquiries` }),
    });
    if (error) console.error("Enquiry email failed:", error);
  } catch (error) {
    console.error("Enquiry email failed:", error);
  }
}

/** The form on /contact. */
export async function POST(req: NextRequest) {
  if (Number(req.headers.get("content-length")) > MOST_BYTES) return NextResponse.json({ error: "Your text is too long." }, { status: 413 });
  const body = await req.json().catch(() => null);

  // People cannot see this field, so only a robot fills it in. It gets the usual answer, and nothing is saved.
  if (body?.website) return NextResponse.json({ ok: true }, { status: 201 });

  const checked = checkEnquiry(body);
  if (!checked.ok) return NextResponse.json({ error: checked.error, field: checked.field }, { status: 400 });

  const address = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  if (!allow(address)) {
    return NextResponse.json({ error: `You sent several requests already. Please wait an hour, or write to ${CONTACT_EMAIL}.` }, { status: 429 });
  }

  try {
    await prisma.enquiry.create({ data: checked.data });
  } catch (error) {
    console.error("Saving an enquiry failed:", error);
    return NextResponse.json({ error: `We could not receive your request just now. Try again, or write to ${CONTACT_EMAIL}.` }, { status: 500 });
  }
  after(() => sendNotice(checked.data));
  return NextResponse.json({ ok: true }, { status: 201 });
}
