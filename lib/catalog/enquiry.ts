/** The rules for the form on /contact. Pure, so it can be tested without a database. */

export type EnquiryInput = { name: string; contact: string; service: string; message: string; budget: string };
export type EnquiryField = "message" | "name" | "contact";
export type CheckedEnquiry = { ok: true; data: EnquiryInput } | { ok: false; field: EnquiryField; error: string };

export const ENQUIRY_STATUS = ["new", "replied", "closed"] as const;
export type EnquiryStatus = (typeof ENQUIRY_STATUS)[number];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const digits = (text: string) => text.replace(/\D/g, "");
const isPhone = (text: string) => /^\+?[\d\s().-]{7,24}$/.test(text) && digits(text).length >= 7;

export function checkEnquiry(body: unknown): CheckedEnquiry {
  const fields = (typeof body === "object" && body !== null ? body : {}) as Record<string, unknown>;
  const read = (key: string, longest: number) => (typeof fields[key] === "string" ? (fields[key] as string).trim().slice(0, longest) : "");
  const data = { name: read("name", 120), contact: read("contact", 160), service: read("service", 120), message: read("message", 5001), budget: read("budget", 120) };
  const no = (field: EnquiryField, error: string): CheckedEnquiry => ({ ok: false, field, error });

  if (data.message.length < 10) return no("message", "Tell us a little more about your project.");
  if (data.message.length > 5000) return no("message", "Make the text shorter: 5,000 letters at most. You can tell us the rest when we talk.");
  if (!data.name) return no("name", "Write your name.");
  if (!EMAIL.test(data.contact) && !isPhone(data.contact)) return no("contact", "Write an email address or a phone number, so we can answer you.");
  return { ok: true, data };
}

/** How the owner answers: by email, on WhatsApp, or with a call when the number has no country. */
export function replyLink(contact: string, service: string): { label: string; href: string } {
  if (contact.includes("@")) {
    return { label: "Reply by email", href: `mailto:${contact}?subject=${encodeURIComponent(`Your request to Techfamz${service ? `: ${service}` : ""}`)}` };
  }
  const number = digits(contact);
  // 0803 123 4567 is a Nigerian number as people write it at home
  const international = contact.startsWith("+") ? number : /^0\d{10}$/.test(number) ? `234${number.slice(1)}` : null;
  return international ? { label: "Reply on WhatsApp", href: `https://wa.me/${international}` } : { label: "Call", href: `tel:${number}` };
}

const MOST_ADDRESSES = 2000;

/** Lets `most` requests through in each `period` for one address. It lives in the memory of the server, so a restart clears it. */
export function createLimiter(most: number, period: number) {
  const seen = new Map<string, { count: number; until: number }>();
  const allow = (address: string, now = Date.now()): boolean => {
    const entry = seen.get(address);
    if (entry && entry.until > now) {
      entry.count++;
      return entry.count <= most;
    }
    seen.delete(address);
    if (seen.size >= MOST_ADDRESSES) for (const oldest of seen.keys()) {
      seen.delete(oldest);
      if (seen.size < MOST_ADDRESSES) break;
    }
    seen.set(address, { count: 1, until: now + period });
    return true;
  };
  return Object.assign(allow, { size: () => seen.size });
}
