import Link from "next/link";
import type { PublicService } from "@/lib/catalog/store";
import { ServiceArt } from "./ServiceArt";

/** Services as tall cards in one row: the illustration, the name and the cut. `short` shows only four on a phone. */
export function ServiceCards({ services, short }: { services: PublicService[]; short?: boolean }) {
  return (
    <ul className="service-cards" data-short={short || undefined} style={{ "--n": Math.max(services.length, 1) } as React.CSSProperties}>
      {services.map((service) => (
        <li key={service.id}>
          <Link href={`/services/${service.slug}`} className="service-card group">
            <span>
              <ServiceArt art={service.art} />
              <h3>{service.name}</h3>
            </span>
            <span aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
