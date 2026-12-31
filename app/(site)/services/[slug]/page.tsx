import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/catalog/Breadcrumb";
import { PointRows } from "@/components/catalog/PointRows";
import { ServiceArt } from "@/components/catalog/ServiceArt";
import { ServiceCards } from "@/components/catalog/ServiceCards";
import { StartBand } from "@/components/sections/StartBand";
import { Steps } from "@/components/sections/Steps";
import { JsonLd } from "@/components/shared/JsonLd";
import { Button } from "@/components/ui/button";
import { findService, getCatalog } from "@/lib/catalog/store";
import { pairs, serviceTitle } from "@/lib/catalog/text";
import { pageMeta } from "@/lib/page-meta";
import { serviceData } from "@/lib/structured-data";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await findService((await params).slug);
  if (!service) notFound();
  return pageMeta({ title: serviceTitle(service.name), description: service.line, path: `/services/${service.slug}` });
}

export default async function ServicePage({ params }: Props) {
  const service = await findService((await params).slug);
  if (!service) notFound();
  const others = (await getCatalog()).services.filter((s) => s.id !== service.id).slice(0, 6);
  const points = pairs(service.delivers);
  const contact = `/contact?service=${service.slug}`;

  return (
    <main>
      <JsonLd data={serviceData(service)} />
      <section className="band-black pt-9 pb-14 lg:pt-14 lg:pb-[76px]">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-[60px]">
          <div className="min-w-0">
            <Breadcrumb href="/services" label="Services" here={service.name} />
            <h1 className="display display-1 mt-5 text-[clamp(1.875rem,4.4vw,3.75rem)] break-words">{service.name}</h1>
            <p className="lede mt-6 mb-8">{service.line}</p>
            <Button asChild size="lg">
              <Link href={contact}>Start a project</Link>
            </Button>
          </div>
          <ServiceArt art={service.art} className="mx-auto w-full max-w-[330px] lg:mr-0 lg:max-w-[470px]" />
        </div>
      </section>

      <section className="py-[68px] lg:py-[110px]">
        <div className="wrap grid gap-x-[60px] gap-y-7 lg:grid-cols-2">
          <h2 className="display display-2">{service.audience || "What it is"}</h2>
          <div>
            <p className="lede">{service.about}</p>
            {service.proof && (
              <p className="mt-6">
                <span className="block text-[0.9375rem] text-text-muted">Proven in our own work</span>
                <strong className="font-[650] text-text-primary">{service.proof}</strong>
              </p>
            )}
          </div>
        </div>
        {points.length > 0 && (
          <div className="wrap pt-16 lg:pt-[84px]">
            <h2 className="display display-2 mb-8 lg:mb-10">What we deliver</h2>
            <PointRows points={points} />
          </div>
        )}
      </section>

      <Steps />
      {others.length > 0 ? (
        <section className="py-[68px] lg:py-[110px]">
          <h2 className="display display-2 wrap mb-8 text-center lg:mb-[52px]">More software services</h2>
          <ServiceCards services={others} />
        </section>
      ) : (
        <div className="h-[68px] lg:h-[110px]" />
      )}
      <StartBand title="Discuss your project with our team" href={contact}>
        Share your goals and we will respond with a clear approach, a defined scope and a transparent estimate.
      </StartBand>
    </main>
  );
}
