import Link from "next/link";
import type { PublicProduct } from "@/lib/catalog/store";
import { cn } from "@/lib/utils";
import { ProductIcon } from "./ProductIcon";
import styles from "./ProductPair.module.css";
import { ProductLink, productMeta } from "./ProductParts";
import { PhoneScreen } from "./Screen";

function Words({ product }: { product: PublicProduct }) {
  return (
    <>
      <div className="mb-4 flex items-center gap-4">
        <ProductIcon name={product.name} icon={product.icon} />
        <h3 className="display display-3 min-w-0 break-words">{product.name}</h3>
      </div>
      <p className="mb-2 text-[0.9375rem] text-text-muted">{productMeta(product)}</p>
      <p>{product.about}</p>
      <p className="mt-6 flex flex-wrap gap-x-7 gap-y-3.5">
        <Link href={`/products/${product.slug}`} className="under">
          About {product.name}
        </Link>
        <ProductLink product={product} className="under" />
      </p>
    </>
  );
}

/** The two featured products on one phone: the first one on black, the second one on blue. */
export function ProductPair({ first, second }: { first: PublicProduct; second: PublicProduct }) {
  return (
    <section className={cn("band-black", styles.pair)}>
      <div className={styles.stage}>
        <div className={styles.layer}>
          <PhoneScreen src={first.pictures[0]} alt={`Screen of ${first.name}`} />
        </div>
        <div className={cn(styles.layer, styles.blue)} />
        <div className={cn(styles.layer, styles.second)}>
          <PhoneScreen src={second.pictures[0]} alt={`Screen of ${second.name}`} />
        </div>
      </div>
      <div className={cn("lg:mx-auto lg:w-full lg:max-w-[79rem] lg:px-10", styles.words)}>
        <div className={styles.first}>
          <h2 className="display display-2 mb-9">Our products</h2>
          <Words product={first} />
        </div>
        <div className={cn("band-blue", styles.last)}>
          <Words product={second} />
        </div>
      </div>
    </section>
  );
}
