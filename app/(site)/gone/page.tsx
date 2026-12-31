import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "This page has closed", robots: { index: false, follow: true } };

/** Shown at the old TID addresses (see proxy.ts), with the status 410. */
export default function GonePage() {
  return (
    <main className="wrap flex-1 py-[68px] lg:py-[110px]">
      <h1 className="display display-1 max-w-[56rem]">The Developer TID has closed</h1>
      <p className="lede mt-6 mb-8">Techfamz is now a software company, and we no longer issue or show developer TIDs. The job board and the blog are still here.</p>
      <div className="flex flex-wrap items-center gap-x-7 gap-y-3.5">
        <Button asChild size="lg">
          <Link href="/jobs">See tech jobs</Link>
        </Button>
        <Link href="/blog" className="under">
          Read the blog
        </Link>
      </div>
    </main>
  );
}
