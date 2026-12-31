import Link from "next/link";
import { ServiceArt } from "@/components/catalog/ServiceArt";
import { StartBand } from "@/components/sections/StartBand";
import { Steps } from "@/components/sections/Steps";
import { EmptyBlock } from "@/components/shared/EmptyBlock";
import { Button } from "@/components/ui/button";
import { getCatalog, type PublicService } from "@/lib/catalog/store";
import { inSentence, pairs } from "@/lib/catalog/text";
import { pageMeta } from "@/lib/page-meta";
import { cn } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Software Development Services in Nigeria",
  description: "Custom software, website design, web applications, mobile apps, AI, payment integration and cloud hosting, designed, engineered and supported by one team.",
  path: "/services",
});

export default async function ServicesPage() {
  const { services } = await getCatalog();
  return (
    <main>
      <section className="band-black pt-11 pb-16 lg:pt-16 lg:pb-[84px]">
        <div className="wrap">
          <h1 className="display display-1 max-w-[62rem]">Software Development Services</h1>
          <p className="lede mt-6 mb-8 max-w-[41rem]">
            Techfamz designs, engineers and supports software for businesses: custom systems, websites, web applications, mobile apps, AI, payments and hosting. One team stays
            accountable from the first consultation to long-term support.
          </p>
          <Button asChild size="lg">
            <Link href="/contact">Start a project</Link>
          </Button>
        </div>
      </section>

      <section className="wrap py-[68px] lg:py-[110px]">
        {services.length > 0 ? (
          <div className="grid gap-x-12 gap-y-14 lg:grid-cols-2 lg:gap-y-[78px]">
            {services.map((service, i) => (
              <ServiceTile key={service.id} service={service} blue={i % 4 === 1 || i % 4 === 2} wide={i === services.length - 1 && services.length % 2 === 1} />
            ))}
          </div>
        ) : (
          <EmptyBlock title="Our services are being updated">Tell us what you need, and we will answer you directly.</EmptyBlock>
        )}
      </section>

      <Steps />
      <div className="h-[68px] lg:h-[110px]" />
      <StartBand title="Not sure where to start?">Tell us about the challenge. We will recommend the right solution, including when you don&apos;t need new software.</StartBand>
    </main>
  );
}

/** One service with everything that matters about it. The last one of an odd number takes the whole width. */
function ServiceTile({ service, blue, wide }: { service: PublicService; blue: boolean; wide: boolean }) {
  return (
    <article className={cn("group min-w-0", wide && "lg:col-span-2 lg:grid lg:grid-cols-2 lg:items-center lg:gap-x-12")}>
      <div className={cn("cut mb-6 grid place-items-center px-6 py-9 [--c:52px] lg:px-8 lg:py-11 lg:[--c:68px]", blue ? "band-blue" : "band-black dark:[--bg-primary:#171b22]", wide && "lg:mb-0")}>
        <ServiceArt art={service.art} className="w-full max-w-[360px]" />
      </div>
      <div className="min-w-0">
        <h2 className="display display-3">{service.name}</h2>
        <p className="mt-3">{service.about || service.line}</p>
        <ul className="mt-4">
          {pairs(service.delivers).map((point) => (
            <li key={point.name} className="border-t border-border-glass py-2.5 break-words">
              {point.name}
            </li>
          ))}
        </ul>
        <p className="mt-5">
          <Link href={`/services/${service.slug}`} className="under">
            Explore {inSentence(service.name)}
          </Link>
        </p>
      </div>
    </article>
  );
}
