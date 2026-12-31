/** Splits a list into pages, for lists in the admin. */

export type Page<T> = { items: T[]; page: number; pages: number; /** The place of the first and last item shown, counted from 1. */ from: number; to: number; total: number };

/** One page of a list. A page that does not exist (any more) becomes the nearest one that does. */
export function pageOf<T>(items: T[], page: number, size: number): Page<T> {
  const pages = Math.max(1, Math.ceil(items.length / size));
  const current = Math.min(pages, Math.max(1, Math.floor(page) || 1));
  const start = (current - 1) * size;
  const shown = items.slice(start, start + size);
  return { items: shown, page: current, pages, from: shown.length ? start + 1 : 0, to: start + shown.length, total: items.length };
}

/** The numbers to show: always the first and the last, the current one and its neighbours. Never more than seven signs. */
export function pageNumbers(page: number, pages: number): (number | "gap")[] {
  const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
  if (pages <= 7) return range(1, pages);
  if (page <= 4) return [...range(1, 5), "gap", pages];
  if (page >= pages - 3) return [1, "gap", ...range(pages - 4, pages)];
  return [1, "gap", page - 1, page, page + 1, "gap", pages];
}
