type Shown = { featured: boolean; shape: string; pictures: string[] };

/**
 * How the products stand on the home page. The first two featured ones share one phone, split by the cut, when both
 * have phone screens. Otherwise every featured product gets a band of its own. The others follow as rows.
 */
export function homeProducts<T extends Shown>(products: T[]): { pair: [T, T] | null; large: T[]; rows: T[] } {
  const featured = products.filter((p) => p.featured);
  const [a, b] = featured;
  const onPhone = (p: T | undefined) => p !== undefined && p.shape === "phone" && p.pictures.length > 0;
  if (onPhone(a) && onPhone(b)) return { pair: [a, b], large: [], rows: products.filter((p) => p !== a && p !== b) };
  const large = featured.length > 0 ? featured : products.slice(0, 1);
  return { pair: null, large, rows: products.filter((p) => !large.includes(p)) };
}
