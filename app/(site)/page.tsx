import { Metadata } from "next";
import Link from "next/link";
import { ProductPair } from "@/components/catalog/ProductPair";
import { ProductBand, ProductRows } from "@/components/catalog/ProductParts";
import { ServiceCards } from "@/components/catalog/ServiceCards";
import Hero from "@/components/sections/Hero";
import LatestPosts from "@/components/sections/LatestPosts";
import { StartBand } from "@/components/sections/StartBand";
import { Steps } from "@/components/sections/Steps";
import { homeProducts } from "@/lib/catalog/home";
import { getCatalog, type PublicProduct } from "@/lib/catalog/store";
import { getLatestPosts } from "@/lib/latest-posts";

// Title, description and share card come from app/layout.tsx
export const metadata: Metadata = { alternates: { canonical: "/" } };

/** The first row of cards on a wide screen */
const CARDS = 6;

export default async function Home() {
  const [posts, { services, products }] = await Promise.all([getLatestPosts(), getCatalog()]);

  return (
    <main>
      <Hero />

      {services.length > 0 && (
        <section className="py-[68px] lg:py-[110px]">
          <h2 className="display display-2 wrap mb-8 text-center lg:mb-[52px]">Software services we&nbsp;offer</h2>
          <ServiceCards services={services.slice(0, CARDS)} short />
          <p className="wrap mt-8 text-center lg:mt-11">
            <Link href="/services" className="under">
              {services.length > 4 ? `See all ${services.length} services` : "See our services"}
            </Link>
          </p>
        </section>
      )}

      <Products products={products} />
      <Steps />
      <LatestPosts posts={posts} />
      <StartBand title="Let's build what your business needs next">Share your goals with our team. We will respond with a clear approach, a defined scope and a transparent estimate.</StartBand>
    </main>
  );
}

function Products({ products }: { products: PublicProduct[] }) {
  if (products.length === 0) return null;
  const { pair, large, rows } = homeProducts(products);
  return (
    <>
      {pair ? (
        <ProductPair first={pair[0]} second={pair[1]} />
      ) : (
        <>
          <section className="band-black pt-16 lg:pt-[84px]">
            <h2 className="display display-2 wrap">Our products</h2>
          </section>
          {large.map((product, i) => (
            <ProductBand key={product.id} product={product} blue={i % 2 === 1} />
          ))}
        </>
      )}
      <div className={rows.length > 0 ? "wrap py-14 lg:py-16" : "h-[68px] lg:h-[110px]"}>{rows.length > 0 && <ProductRows products={rows} />}</div>
    </>
  );
}
