import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/catalog/Breadcrumb";
import { PointRows } from "@/components/catalog/PointRows";
import { ProductIcon } from "@/components/catalog/ProductIcon";
import { ProductLink } from "@/components/catalog/ProductParts";
import { PhoneScreen, WindowScreen } from "@/components/catalog/Screen";
import { StartBand } from "@/components/sections/StartBand";
import { JsonLd } from "@/components/shared/JsonLd";
import { findProduct, getCatalog, type PublicProduct } from "@/lib/catalog/store";
import { pairs, productHeading } from "@/lib/catalog/text";
import { pageMeta } from "@/lib/page-meta";
import { productData } from "@/lib/structured-data";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await findProduct((await params).slug);
  if (!product) notFound();
  return pageMeta({ title: productHeading(product), description: product.about, path: `/products/${product.slug}` });
}

/** Phones that fit next to each other at the top of the page */
const SHELF = 4;

export default async function ProductPage({ params }: Props) {
  const product = await findProduct((await params).slug);
  if (!product) notFound();
  // The page keeps the colour the product has in the list
  const blue = (await getCatalog()).products.findIndex((p) => p.id === product.id) % 2 === 1;
  const features = pairs(product.features);
  const facts = [{ name: "Type", text: product.kind }, ...pairs(product.facts).filter((fact) => fact.text), { name: "Made by", text: "Techfamz" }];
  const onPhone = product.shape === "phone";
  const more = product.pictures.slice(onPhone ? SHELF : 1);

  return (
    <main>
      <JsonLd data={productData(product)} />
      <section className={cn("overflow-hidden pt-9 lg:pt-[60px]", blue ? "band-blue" : "band-black")}>
        <div className="wrap">
          <Breadcrumb href="/products" label="Products" here={product.name} />
          <div className="grid gap-x-[60px] gap-y-6 pt-6 pb-10 lg:grid-cols-2 lg:items-end lg:pb-14">
            <div className="min-w-0">
              <ProductIcon name={product.name} icon={product.icon} className="mb-5" />
              <h1 className="display display-1 text-[clamp(1.875rem,4.4vw,3.75rem)] break-words">{productHeading(product)}</h1>
            </div>
            <div>
              <p className="lede mb-7">{product.about}</p>
              {product.status === "soon" ? (
                <p className="font-bold text-text-primary">Coming soon</p>
              ) : (
                <ProductLink
                  product={product}
                  className={cn("arm inline-flex items-center font-[650] whitespace-nowrap transition-colors [--arm-h:52px]", blue ? "bg-white text-black [--arm-focus:#000000] hover:bg-[#dbe7ff]" : "bg-brand text-white hover:bg-brand-hover")}
                />
              )}
            </div>
          </div>
          <Screens product={product} />
        </div>
      </section>

      <section className="py-[68px] lg:py-[110px]">
        <div className="wrap">
          {features.length > 0 && (
            <>
              <h2 className="display display-2 mb-8 lg:mb-11">Capabilities</h2>
              <PointRows points={features} />
            </>
          )}
          {more.length > 0 && (
            <ul className={cn("grid gap-6", features.length > 0 && "mt-16", onPhone ? "grid-cols-2 [--w:100%] lg:grid-cols-4" : "lg:grid-cols-2")}>
              {more.map((src) => (
                <li key={src}>
                  {onPhone ? (
                    <PhoneScreen src={src} alt={`Screen of ${product.name}`} sizes="(min-width: 1024px) 280px, 46vw" className="rounded-[28px] p-1.5 [&_img]:rounded-[22px]" />
                  ) : (
                    <WindowScreen src={src} alt={`Screen of ${product.name}`} sizes="(min-width: 1024px) 580px, 92vw" />
                  )}
                </li>
              ))}
            </ul>
          )}
          <dl className={cn("rows", (features.length > 0 || more.length > 0) && "mt-12 lg:mt-16")}>
            {facts.map((fact, i) => (
              <div key={i} className="grid gap-x-10 gap-y-0.5 py-3.5 md:grid-cols-[220px_1fr]">
                <dt className="text-text-muted">{fact.name}</dt>
                <dd className="min-w-0 font-[650] break-words text-text-primary">{fact.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <StartBand title="Planning a product of your own?">Our team can take it from first concept to a live, supported platform.</StartBand>
    </main>
  );
}

function Screens({ product }: { product: PublicProduct }) {
  const [first] = product.pictures;
  if (!first) return <div className="h-6" />;
  if (product.shape === "phone") {
    return (
      <div className="shelf">
        {product.pictures.slice(0, SHELF).map((src, i) => (
          <PhoneScreen key={src} src={src} alt={`Screen of ${product.name}`} priority={i < 2} />
        ))}
      </div>
    );
  }
  return (
    <div className="h-[230px] overflow-hidden lg:h-[500px]">
      <WindowScreen src={first} alt={`Screen of ${product.name}`} priority />
    </div>
  );
}
