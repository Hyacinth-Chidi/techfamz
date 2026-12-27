import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { format } from "date-fns";
import sanitizeHtml from "sanitize-html";
import type { Metadata, ResolvingMetadata } from "next";
import { ApplyButtons } from "@/components/jobs/ApplyButtons";
import { Suspense } from "react";
import { JobDetailSkeleton } from "@/components/jobs/JobCardSkeleton";
import { SharePost } from "@/components/blog/SharePost";

interface Props {
  params: Promise<{ slug: string }>;
}

async function getJobBySlug(slug: string) {
  try {
    return await prisma.job.findUnique({
      where: { slug },
    });
  } catch (error) {
    console.error("Failed to fetch job:", error);
    return null;
  }
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const resolvedParams = await params;
  const job = await getJobBySlug(resolvedParams.slug);

  if (!job) {
    return { title: "Job Not Found" };
  }

  return {
    title: `${job.title} at ${job.company}`,
    description: `${job.type} · ${job.location}${job.salary ? ` · ${job.salary}` : ""}. Apply now on Techfamz.`,
    openGraph: {
      title: `${job.title} at ${job.company} — Techfamz Jobs`,
      description: `${job.type} role at ${job.company}. ${job.location}.`,
      url: `https://www.techfamz.com/jobs/${resolvedParams.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${job.title} at ${job.company}`,
      description: `${job.type} · ${job.location}${job.salary ? ` · ${job.salary}` : ""}. Apply now on Techfamz.`,
    },
    alternates: {
      canonical: `/jobs/${job.slug}`,
    },
  };
}

async function JobDetail({ slug }: { slug: string }) {
  const job = await getJobBySlug(slug);

  if (!job || !job.published) {
    notFound();
  }

  // Smart apply link: detect email vs URL
  const rawUrl = job.applyUrl.trim();
  const isEmail = rawUrl.startsWith("mailto:") || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawUrl);
  
  let applyHref = rawUrl;
  if (isEmail && !rawUrl.startsWith("mailto:")) {
    applyHref = `mailto:${rawUrl}`;
  } else if (!isEmail && !rawUrl.startsWith("http") && !rawUrl.startsWith("/")) {
    applyHref = `https://${rawUrl}`;
  }

  const facts = [
    { label: "Location", value: job.location },
    { label: "Type", value: job.type },
    { label: "Salary", value: job.salary },
    { label: "Posted", value: format(job.createdAt, "MMMM d, yyyy") },
  ].filter((fact) => fact.value);

  // JSON-LD Structured Data for Google Jobs
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: job.createdAt.toISOString(),
    hiringOrganization: {
      "@type": "Organization",
      name: job.company,
    },
    jobLocation: {
      "@type": "Place",
      address: job.location,
    },
    employmentType: job.type.toUpperCase().replace("-", "_"),
    ...(job.salary && {
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          value: job.salary,
        },
      },
    }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-[760px] px-5 pt-9 pb-20 md:px-6 md:pt-[54px]">
        <Link href="/jobs" className="text-[0.90625rem] font-semibold text-accent-blue-light hover:underline hover:underline-offset-4">
          Back to Tech Jobs
        </Link>

        <h1 className="mt-5 mb-4 text-[clamp(2.0625rem,4vw,3.25rem)] leading-[1.08] font-extrabold tracking-[-0.024em] text-balance break-words [font-stretch:112%]">
          {job.title}
        </h1>
        <p className="text-[1.3125rem] leading-snug">{job.company}</p>

        <dl className="my-8 flex flex-wrap gap-x-12 gap-y-5 border-y border-border-glass py-[22px]">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-sm text-text-muted">{fact.label}</dt>
              <dd className="font-[650] text-text-primary">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <ApplyButtons applyUrl={job.applyUrl} isEmail={isEmail} applyHref={applyHref} size="large" />
          <SharePost title={`${job.title} at ${job.company}`} path={`/jobs/${job.slug}`} className="border-none py-0" />
        </div>

        <h2 className="display display-3 mt-12 mb-6">About This Role</h2>
        <div
          className="prose article"
          dangerouslySetInnerHTML={{
            __html: sanitizeHtml(job.description, {
              transformTags: { h1: "h2" },
              allowedTags: [
                "h1","h2","h3","h4","h5","h6",
                "p","br","strong","em","u","s","del","mark","code","pre","blockquote","hr",
                "ul","ol","li",
                "a","img",
                "table","thead","tbody","tr","th","td",
                "div","span",
              ],
              allowedAttributes: {
                a: ["href", "target", "rel", "class"],
                img: ["src", "alt", "class", "width", "height"],
                "*": ["class", "style"],
              },
              allowedStyles: {
                "*": {
                  "text-align": [/^(left|right|center|justify)$/],
                },
              },
            }),
          }}
        />

        <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border-glass pt-8">
          <p className="text-xl font-[750] text-text-primary">Interested in this role?</p>
          <ApplyButtons applyUrl={job.applyUrl} isEmail={isEmail} applyHref={applyHref} size="normal" />
        </div>
      </div>
    </>
  );
}

export default async function JobDetailPage({ params }: Props) {
  const resolvedParams = await params;

  return (
    <main className="min-h-screen">
      <Suspense fallback={<JobDetailSkeleton />}>
        <JobDetail slug={resolvedParams.slug} />
      </Suspense>
    </main>
  );
}
