import Link from "next/link";
import type { PublicProduct } from "@/lib/catalog/store";
import { cn } from "@/lib/utils";
import { ProductIcon } from "./ProductIcon";
import { PhoneScreen, WindowScreen } from "./Screen";

/** What kind of product it is, and whether people can use it yet. */
export const productMeta = (p: PublicProduct) => (p.status === "soon" ? `${p.kind}. Coming soon` : p.kind);

/** The link to the product itself, outside this site. A product that is not out yet has none. */
export function ProductLink({ product, className }: { product: PublicProduct; className?: string }) {
  if (product.status !== "live" || !product.url) return null;
  return (
    <a href={product.url} target="_blank" rel="noopener" className={className}>
      {product.linkText}
    </a>
  );
}

/** A product across the whole width, with its own screens. The bands take turns in black and blue. */
export function ProductBand({ product, blue }: { product: PublicProduct; blue?: boolean }) {
  const screens = product.pictures;
  return (
    <section className={cn("overflow-hidden pt-16 lg:pt-[88px]", blue ? "band-blue" : "band-black")}>
      <div className="wrap grid gap-10 lg:grid-cols-2 lg:items-end lg:gap-[60px]">
        <div className="min-w-0 self-center lg:pb-[88px]">
          <div className="mb-4 flex items-center gap-4">
            <ProductIcon name={product.name} icon={product.icon} />
            <h2 className="display display-2 min-w-0 break-words">{product.name}</h2>
          </div>
          <p className="mb-3.5 text-[0.9375rem] text-text-muted">{productMeta(product)}</p>
          <p className="lede">{product.about}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3.5">
            <Link
              href={`/products/${product.slug}`}
              className={cn("arm inline-flex items-center font-[650] whitespace-nowrap transition-colors", blue ? "bg-white text-black [--arm-focus:#000000] hover:bg-[#dbe7ff]" : "bg-brand text-white hover:bg-brand-hover")}
            >
              See {product.name}
            </Link>
            <ProductLink product={product} className="under" />
          </div>
        </div>
        {product.shape === "phone" && screens.length > 0 ? (
          <div className="shelf-pair">
            {screens.slice(0, 2).map((src) => (
              <PhoneScreen key={src} src={src} alt={`Screen of ${product.name}`} sizes="270px" />
            ))}
          </div>
        ) : (
          <div className="h-60 overflow-hidden lg:h-[400px]">
            {screens[0] ? (
              <WindowScreen src={screens[0]} alt={`Screen of ${product.name}`} sizes="(min-width: 1024px) 620px, 112vw" className="w-[112%]" />
            ) : (
              // Without a picture the name stands in an empty window
              <span aria-hidden="true" className="display grid h-full place-items-center border-2 border-b-0 border-[#4b515e] bg-[#0c0e12] p-7 text-center text-[clamp(1.75rem,3.4vw,2.875rem)] break-words">
                {product.name}
              </span>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

/** Products that are not shown large: one line each. */
export function ProductRows({ products }: { products: PublicProduct[] }) {
  return (
    <ul className="rows">
      {products.map((product) => (
        <li key={product.id}>
          <Link href={`/products/${product.slug}`} className="group grid gap-x-11 gap-y-2.5 py-7 lg:grid-cols-[1fr_1.2fr_180px] lg:items-center">
            <span className="flex min-w-0 items-center gap-4">
              <ProductIcon name={product.name} icon={product.icon} />
              <h3 className="title-link display display-3 min-w-0 break-words">{product.name}</h3>
            </span>
            <span>{product.line}</span>
            <span className="text-[0.9375rem] text-text-muted">{productMeta(product)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
