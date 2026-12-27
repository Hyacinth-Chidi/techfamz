import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CTASection() {
  return (
    <section id="join">
      {/* The slab: 440 high, its end moves 358 across, the angle of the logo */}
      <div className="band-blue cut grid items-center pt-16 pb-24 [--c:75px] lg:min-h-[440px] lg:py-10 lg:[clip-path:polygon(0_0,calc(100%-70px)_0,calc(100%-428px)_100%,0_100%)]">
        <div className="wrap">
          <h2 className="display display-2 max-w-[47.5rem]">The Next Era of African Tech Begins With You.</h2>
          <p className="lede mt-4 lg:max-w-[37.5rem]">
            Claim your verified developer identity, get discovered by forward-thinking companies, and collaborate with top-tier African engineers.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Button asChild variant="light" size="lg">
              <Link href="/identity/claim">Claim Developer Passport</Link>
            </Button>
            <Link href="/partners" className="under">
              Partner With Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
