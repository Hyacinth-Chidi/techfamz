/** Checks what the owner saves as a service or a product. Pure, so it can be tested without a database. */
import slugify from "slugify";
import { ART } from "./art.ts";

export type ServiceInput = { name: string; line: string; audience: string; about: string; delivers: string; proof: string; art: string; status: string };
export type ProductInput = {
  name: string;
  title: string;
  kind: string;
  line: string;
  about: string;
  features: string;
  facts: string;
  url: string;
  linkText: string;
  icon: string;
  pictures: string[];
  shape: string;
  featured: boolean;
  status: string;
};
export type Checked<T> = { ok: true; data: T } | { ok: false; error: string };

export const PRODUCT_KINDS = ["Mobile app", "Web application", "Website", "Business software"];
export const SERVICE_STATUS = ["live", "hidden"];
export const PRODUCT_STATUS = ["live", "soon", "hidden"];
export const MAX_PICTURES = 8;

const LONGEST = 5000;
const oneOf = (value: string, allowed: string[], otherwise: string) => (allowed.includes(value) ? value : otherwise);

/** The site only shows its own pictures and the ones the admin uploaded. Any other address would break the page. */
const isOurPicture = (url: string) => /^\/products\/[\w.-]+$/.test(url) || url.startsWith("https://res.cloudinary.com/");

function webAddress(value: string): string | null {
  if (!value) return "";
  const full = /^[a-z][a-z\d+.-]*:/i.test(value) ? value : `https://${value}`;
  if (/\s/.test(full) || !URL.canParse(full)) return null;
  const url = new URL(full);
  return /^https?:$/.test(url.protocol) && url.hostname.includes(".") ? url.href : null;
}

const trimmed = <T extends object>(input: T): T =>
  Object.fromEntries(Object.entries(input).map(([key, value]) => [key, typeof value === "string" ? value.replace(/\r\n/g, "\n").trim() : value])) as T;

/** What every entry needs: a name that gives an address, no endless texts, and no gaps in what visitors see. */
function problem(data: { name: string; line: string; about: string; status: string }): string | null {
  if (!data.name) return "Give it a name first.";
  if (!addressOf(data.name)) return "The name needs at least one letter or number.";
  if (data.name.length > 80) return "Make the name shorter: 80 letters at most.";
  if (Object.values(data).some((value) => typeof value === "string" && value.length > LONGEST)) return `One of the texts is too long: ${LONGEST} letters at most.`;
  if (data.status === "hidden") return null;
  if (!data.line) return "Write the one line before you show it on the site, or save it as hidden.";
  if (!data.about) return "Write the description before you show it on the site, or save it as hidden.";
  return null;
}

export function checkService(input: ServiceInput): Checked<ServiceInput> {
  const t = trimmed(input);
  const data = { ...t, art: Object.hasOwn(ART, t.art) ? t.art : "custom", status: oneOf(t.status, SERVICE_STATUS, "hidden") };
  const error = problem(data);
  return error ? { ok: false, error } : { ok: true, data };
}

export function checkProduct(input: ProductInput): Checked<ProductInput> {
  const t = trimmed(input);
  const url = webAddress(t.url);
  if (url === null) return { ok: false, error: "The link is not a web address. It looks like https://example.com." };
  const linkText = !url ? "" : t.linkText || (new URL(url).hostname === "play.google.com" ? "Get it on Google Play" : `Open ${t.name}`);
  const data = {
    ...t,
    url,
    linkText,
    kind: oneOf(t.kind, PRODUCT_KINDS, "Web application"),
    shape: oneOf(t.shape, ["phone", "wide"], "wide"),
    status: oneOf(t.status, PRODUCT_STATUS, "hidden"),
    icon: isOurPicture(t.icon) ? t.icon : "",
    pictures: t.pictures.filter(isOurPicture).slice(0, MAX_PICTURES),
    featured: Boolean(t.featured),
  };
  const error = problem(data);
  return error ? { ok: false, error } : { ok: true, data };
}

const addressOf = (name: string) => slugify(name, { lower: true, strict: true });

/** The address of something new. It is made once, so a later change of the name breaks no links. */
export function freeSlug(name: string, taken: string[]): string {
  const base = addressOf(name);
  let slug = base;
  for (let n = 2; taken.includes(slug); n++) slug = `${base}-${n}`;
  return slug;
}

/** The new order after one entry moved one place up. */
export function moveUp(ids: string[], id: string): string[] {
  const at = ids.indexOf(id);
  if (at < 1) return ids;
  const next = [...ids];
  [next[at - 1], next[at]] = [next[at], next[at - 1]];
  return next;
}
