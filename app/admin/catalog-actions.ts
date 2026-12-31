"use server";

import { getServerSession } from "next-auth";
import { revalidatePath, updateTag } from "next/cache";
import { after } from "next/server";
import { authOptions } from "@/lib/auth";
import { checkProduct, checkService, freeSlug, moveUp, type ProductInput, type ServiceInput } from "@/lib/catalog/input";
import { CATALOG_TAG } from "@/lib/catalog/store";
import { changedPaths, submitToIndexNow } from "@/lib/indexnow";
import { prisma } from "@/lib/prisma";
import type { ActionResult } from "./actions";

/*
 * Services and products. Both are lists that the owner orders, hides and deletes in the same way, so they share
 * these actions. Each action checks the session itself.
 */

export type CatalogKind = "services" | "products";

const SESSION_EXPIRED = "Your session has expired. Please sign in again.";
const FAILED = "Something went wrong. Please try again.";
const GONE = "It doesn't exist any more. Reload the page.";
const ORDER = [{ position: "asc" as const }, { createdAt: "asc" as const }];

type State = { slug: string; status: string } | null;
const isPublic = (state: State) => state && { slug: state.slug, published: state.status !== "hidden" };

/** Checks the session, does the work, then refreshes the admin, the public pages and (for public changes) Bing. */
async function change<T>(kind: CatalogKind, work: () => Promise<ActionResult<T> & { before?: State; after?: State }>): Promise<ActionResult<T>> {
  const session = await getServerSession(authOptions);
  if (!session?.user) return { ok: false, error: SESSION_EXPIRED };
  try {
    const { before = null, after: now = null, ...result } = await work();
    if (result.ok) {
      updateTag(CATALOG_TAG);
      revalidatePath(`/admin/${kind}`);
      const paths = changedPaths(`/${kind}`, isPublic(before), isPublic(now));
      if (paths.length > 0) after(() => submitToIndexNow(paths));
    }
    return result as ActionResult<T>;
  } catch (error) {
    console.error(`Saving ${kind} failed:`, error);
    const code = (error as { code?: string } | null)?.code;
    return { ok: false, error: code === "P2025" ? GONE : FAILED };
  }
}

const STATE = { slug: true, status: true } as const;

export async function saveService(id: string, input: ServiceInput): Promise<ActionResult<{ id: string; slug: string }>> {
  return change("services", async () => {
    const checked = checkService(input);
    if (!checked.ok) return checked;
    if (id !== "new") {
      const before = await prisma.service.findUnique({ where: { id }, select: STATE });
      const saved = await prisma.service.update({ where: { id }, data: checked.data });
      return { ok: true, data: { id, slug: saved.slug }, before, after: saved };
    }
    const all = await prisma.service.findMany({ select: { slug: true, position: true } });
    const saved = await prisma.service.create({
      data: { ...checked.data, slug: freeSlug(checked.data.name, all.map((s) => s.slug)), position: Math.max(0, ...all.map((s) => s.position)) + 1 },
    });
    return { ok: true, data: { id: saved.id, slug: saved.slug }, after: saved };
  });
}

export async function saveProduct(id: string, input: ProductInput): Promise<ActionResult<{ id: string; slug: string }>> {
  return change("products", async () => {
    const checked = checkProduct(input);
    if (!checked.ok) return checked;
    if (id !== "new") {
      const before = await prisma.product.findUnique({ where: { id }, select: STATE });
      const saved = await prisma.product.update({ where: { id }, data: checked.data });
      return { ok: true, data: { id, slug: saved.slug }, before, after: saved };
    }
    const all = await prisma.product.findMany({ select: { slug: true, position: true } });
    const saved = await prisma.product.create({
      data: { ...checked.data, slug: freeSlug(checked.data.name, all.map((p) => p.slug)), position: Math.max(0, ...all.map((p) => p.position)) + 1 },
    });
    return { ok: true, data: { id: saved.id, slug: saved.slug }, after: saved };
  });
}

/** Shows or hides an entry. What is not finished cannot be shown: the same rules hold as in its form. */
export async function setCatalogVisible(kind: CatalogKind, id: string, visible: boolean): Promise<ActionResult> {
  return change(kind, async () => {
    const status = visible ? "live" : "hidden";
    if (kind === "services") {
      const before = await prisma.service.findUniqueOrThrow({ where: { id } });
      const checked = checkService({ ...before, status });
      if (!checked.ok) return checked;
      return { ok: true, data: null, before, after: await prisma.service.update({ where: { id }, data: { status }, select: STATE }) };
    }
    const before = await prisma.product.findUniqueOrThrow({ where: { id } });
    const checked = checkProduct({ ...before, status });
    if (!checked.ok) return checked;
    return { ok: true, data: null, before, after: await prisma.product.update({ where: { id }, data: { status }, select: STATE }) };
  });
}

export async function moveCatalogUp(kind: CatalogKind, id: string): Promise<ActionResult> {
  return change(kind, async () => {
    const rows = kind === "services" ? await prisma.service.findMany({ orderBy: ORDER, select: { id: true } }) : await prisma.product.findMany({ orderBy: ORDER, select: { id: true } });
    const ids = moveUp(rows.map((row) => row.id), id);
    // Raw, because a new place in the list is not an edit: "updatedAt" tells Google when a page changed
    await prisma.$transaction(
      ids.map((one, i) =>
        kind === "services"
          ? prisma.$executeRaw`UPDATE "Service" SET "position" = ${i + 1} WHERE "id" = ${one}`
          : prisma.$executeRaw`UPDATE "Product" SET "position" = ${i + 1} WHERE "id" = ${one}`
      )
    );
    return { ok: true, data: null };
  });
}

export async function deleteCatalogEntry(kind: CatalogKind, id: string): Promise<ActionResult> {
  return change(kind, async () => {
    const before = kind === "services" ? await prisma.service.delete({ where: { id }, select: STATE }) : await prisma.product.delete({ where: { id }, select: STATE });
    return { ok: true, data: null, before };
  });
}
