import HeroSection from "@/components/sections/HeroSection";
import LatestPosts from "@/components/sections/LatestPosts";
import ShiftSection from "@/components/sections/ShiftSection";
import MissionSection from "@/components/sections/MissionSection";
import CTASection from "@/components/sections/CTASection";
import { SampleCard } from "@/components/tid/SampleCard";
import { Button } from "@/components/ui/button";
import { getLatestPosts } from "@/lib/latest-posts";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

// The articles come from the database, which is not there while the site is being built
export const dynamic = "force-dynamic";

export default async function Home() {
  const posts = await getLatestPosts();

  return (
    <main>
      <HeroSection />
      <LatestPosts posts={posts} />

      <section className="band-blue py-[68px] lg:py-[84px]">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-[60px]">
          <div>
            <h2 className="display display-2">One Identity. Verified & Recognized.</h2>
            <p className="lede mt-5 mb-8">
              Introducing <strong className="font-bold">TID</strong> — your permanent developer passport that establishes technical credibility, enables discovery, and unlocks curated opportunities.
            </p>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
              <Button asChild variant="light" size="lg">
                <Link href="/identity/claim">Claim Your TID Free</Link>
              </Button>
              <Link href="/identity" className="under">
                Learn More
              </Link>
            </div>
          </div>
          <SampleCard />
        </div>
      </section>

      <ShiftSection />
      <MissionSection />
      <CTASection />
    </main>
  );
}
