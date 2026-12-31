import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { getCatalog } from "@/lib/catalog/store";
import { pageMeta } from "@/lib/page-meta";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata = pageMeta({
  title: "Start a Software Project",
  description: "Tell Techfamz about your goals. Our team reviews your request, recommends the right approach and sends a written proposal with scope, timeline and cost.",
  path: "/contact",
});

const NEXT = [
  "We review your request and arrange a consultation.",
  "You receive a written proposal with scope, timeline and cost.",
  "Work begins only when you approve it.",
];

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const [{ service }, { services }] = await Promise.all([searchParams, getCatalog()]);
  // The page of a service links here with its name already chosen
  const chosen = services.find((s) => s.slug === service)?.name ?? "";

  return (
    <main>
      <section className="band-black pt-11 pb-14 lg:pt-16 lg:pb-[72px]">
        <div className="wrap">
          <h1 className="display display-1 max-w-[57rem]">Let&apos;s Discuss Your Project</h1>
          <p className="lede mt-6">Tell us about your goals. Our team will review your request and recommend the right approach.</p>
        </div>
      </section>

      <section className="wrap grid items-start gap-x-[60px] gap-y-14 pt-14 pb-[68px] lg:grid-cols-[1.35fr_1fr] lg:pt-[68px] lg:pb-[110px]">
        <EnquiryForm key={chosen} services={services.map((s) => s.name)} chosen={chosen} />
        <div className="min-w-0">
          <h2 className="display display-3">What happens next</h2>
          <ol className="mt-3">
            {NEXT.map((step) => (
              <li key={step} className="border-t border-border-glass py-2.5">
                {step}
              </li>
            ))}
          </ol>
          <h2 className="display display-3 mt-11">Prefer email?</h2>
          <p className="mt-3">
            <a href={`mailto:${CONTACT_EMAIL}`} className="under break-all">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
