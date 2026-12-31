import Link from "next/link";
import { ProductBand } from "@/components/catalog/ProductParts";
import { EmptyBlock } from "@/components/shared/EmptyBlock";
import { Button } from "@/components/ui/button";
import { getCatalog } from "@/lib/catalog/store";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta({
  title: "Software Products We Own and Operate",
  description: "Mobile apps, web applications and business software that Techfamz designs, engineers and operates itself.",
  path: "/products",
});

export default async function ProductsPage() {
  const { products } = await getCatalog();
  return (
    <main>
      <section className="band-black pt-11 pb-10 lg:pt-16 lg:pb-5">
        <div className="wrap">
          <h1 className="display display-1 max-w-[62rem]">Software Products We Own and Operate</h1>
          <p className="lede mt-6 max-w-[39rem]">Our products are the clearest proof of how we work. We design, engineer and operate every one of them ourselves.</p>
        </div>
      </section>

      {products.map((product, i) => (
        <ProductBand key={product.id} product={product} blue={i % 2 === 1} />
      ))}
      {products.length === 0 && (
        <div className="wrap pt-[68px] lg:pt-[110px]">
          <EmptyBlock title="Our products are being updated">Please come back soon.</EmptyBlock>
        </div>
      )}

      <section className="py-[68px] lg:py-[110px]">
        <div className="wrap grid items-center gap-x-[60px] gap-y-6 lg:grid-cols-2">
          <h2 className="display display-2">Put the same team on your project</h2>
          <div>
            <p className="lede mb-7">The people who design and engineer these products can do the same for your business.</p>
            <Button asChild size="lg">
              <Link href="/contact">Start a project</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
