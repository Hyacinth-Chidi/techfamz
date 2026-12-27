import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { format } from "date-fns";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tech Jobs",
  description: "Discover the latest tech job openings curated by the Techfamz community. Find your next opportunity in engineering, design, product, and more.",
  openGraph: {
    title: "Tech Jobs — Techfamz",
    description: "Discover the latest tech job openings curated by the Techfamz community. Find your next opportunity in engineering, design, product, and more.",
    url: "https://www.techfamz.com/jobs",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tech Jobs — Techfamz",
    description: "Discover the latest tech job openings curated by the Techfamz community.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "/jobs",
  },
};

export const dynamic = "force-dynamic";

async function getPublishedJobs() {
  try {
    return await prisma.job.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        slug: true,
        company: true,
        location: true,
        type: true,
        salary: true,
        category: true,
        createdAt: true,
      },
    });
  } catch (error) {
    console.error("Failed to fetch jobs:", error);
    return null;
  }
}

import { Suspense } from "react";
import { JobsListSkeleton } from "@/components/jobs/JobCardSkeleton";
import { EmptyBlock } from "@/components/shared/EmptyBlock";
import { Button } from "@/components/ui/button";

// The new server component handling the async DB fetch
async function JobsList() {
  const jobs = await getPublishedJobs();

  if (jobs === null) {
    return (
      <EmptyBlock
        title="Something went wrong"
        action={
          <Button asChild>
            <Link href="/jobs">Try Again</Link>
          </Button>
        }
      >
        We couldn&apos;t load jobs right now. Please try again later.
      </EmptyBlock>
    );
  }

  if (jobs.length === 0) {
    return <EmptyBlock title="No openings yet">We&apos;re sourcing new opportunities. Check back soon.</EmptyBlock>;
  }

  return (
    <div className="rows">
      {jobs.map((job) => (
        <Link key={job.id} href={`/jobs/${job.slug}`} className="group grid gap-x-8 gap-y-3 py-7 lg:grid-cols-[1.6fr_1fr] lg:items-center">
          <div className="min-w-0">
            <h2 className="display display-3 title-link break-words">{job.title}</h2>
            <p className="mt-2">
              <span className="font-[650] text-text-primary">{job.company}</span>
              {job.location && <>, {job.location}</>}
            </p>
          </div>
          <div>
            <p>
              <span className="font-[650] text-accent-blue-light">{job.type}</span>
              {job.salary && <>, {job.salary}</>}
            </p>
            <p className="flex flex-wrap gap-x-4 text-sm text-text-muted">
              <span>{format(new Date(job.createdAt), "MMM d, yyyy")}</span>{" "}
              {job.category && <span>{job.category}</span>}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function JobsPage() {
  return (
    <main>
      <section className="band-black pt-10 pb-14 lg:pt-14 lg:pb-16">
        <div className="wrap">
          <h1 className="display display-1">Tech Opportunities</h1>
          <p className="lede mt-5 max-w-[40rem]">
            Curated roles from top tech hubs across Africa and remote teams worldwide. Connect directly using your verified TID.
          </p>
        </div>
      </section>

      <div className="wrap pt-10 pb-20 lg:pt-[60px] lg:pb-[110px]">
        <Suspense fallback={<JobsListSkeleton />}>
          <JobsList />
        </Suspense>
      </div>
    </main>
  );
}
