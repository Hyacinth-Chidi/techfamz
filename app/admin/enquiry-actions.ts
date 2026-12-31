"use server";

import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { authOptions } from "@/lib/auth";
import { ENQUIRY_STATUS, type EnquiryStatus } from "@/lib/catalog/enquiry";
import { prisma } from "@/lib/prisma";
import type { ActionResult } from "./actions";

const LONGEST_NOTE = 5000;

/** Checks the session, does the work and refreshes the pages that show enquiries. */
async function change(work: () => Promise<unknown>): Promise<ActionResult> {
  const session = await getServerSession(authOptions);
  if (!session?.user) return { ok: false, error: "Your session has expired. Please sign in again." };
  try {
    await work();
  } catch (error) {
    console.error("Changing an enquiry failed:", error);
    const gone = (error as { code?: string } | null)?.code === "P2025";
    return { ok: false, error: gone ? "This enquiry doesn't exist any more. Reload the page." : "Something went wrong. Please try again." };
  }
  revalidatePath("/admin");
  revalidatePath("/admin/enquiries");
  return { ok: true, data: null };
}

export async function setEnquiryStatus(id: string, status: EnquiryStatus): Promise<ActionResult> {
  if (!ENQUIRY_STATUS.includes(status)) return { ok: false, error: "Something went wrong. Please try again." };
  return change(() => prisma.enquiry.update({ where: { id }, data: { status } }));
}

export async function saveEnquiryNote(id: string, note: string): Promise<ActionResult> {
  if (note.length > LONGEST_NOTE) return { ok: false, error: `Make the note shorter: ${LONGEST_NOTE} letters at most.` };
  return change(() => prisma.enquiry.update({ where: { id }, data: { note: note.trim() } }));
}

export async function deleteEnquiry(id: string): Promise<ActionResult> {
  return change(() => prisma.enquiry.delete({ where: { id } }));
}
