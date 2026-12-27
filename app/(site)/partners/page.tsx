import ApplyPartnershipButton from "@/components/partners/ApplyPartnershipButton";
import { FactRows } from "@/components/shared/FactRows";
import { cn } from "@/lib/utils";

const benefits = [
  {
    title: "Discover Verified Developers",
    description: "Access a curated pool of developers and engineers, each verified through the Techfamz Identity (TID) system.",
  },
  {
    title: "Post Opportunities",
    description: "Share job openings, freelance gigs, and project-based roles directly to a targeted developer community.",
  },
  {
    title: "Collaborate on Innovation",
    description: "Co-create solutions through hackathons, mentorship programs, and joint development initiatives.",
  },
  {
    title: "Build Ecosystem Relationships",
    description: "Forge long-term strategic partnerships within a growing, structured African tech ecosystem.",
  },
];

const steps = [
  { step: "01", title: "Apply", desc: "Submit a partnership application through our platform." },
  { step: "02", title: "Review", desc: "Our team evaluates alignment with ecosystem goals." },
  { step: "03", title: "Onboard", desc: "Get integrated into the Techfamz partner network." },
  { step: "04", title: "Grow", desc: "Access talent, collaborate, and scale together." },
];

export default function PartnersPage() {
  return (
    <main>
      <section className="band-black pt-11 pb-16 lg:pt-16 lg:pb-24">
        <div className="wrap">
          <h1 className="display display-1 max-w-[59rem]">Access Structured African Tech Talent</h1>
          <p className="lede mt-6">
            Techfamz is building a curated network of developers and engineers across multiple
            disciplines in modern technology.
          </p>
        </div>
      </section>

      <section className="py-[68px] lg:py-[110px]">
        <div className="wrap">
          <h2 className="display display-2">Why Partner With Techfamz</h2>
          <p className="lede mt-5 mb-11">We are creating alignment between skill and demand.</p>
          <FactRows items={benefits} />
        </div>
      </section>

      <section className="bg-bg-secondary py-[68px] lg:py-[110px]">
        <div className="wrap">
          <h2 className="display display-2 mb-10">How Partnership Works</h2>
          {/* Four arms that fit into each other; on a phone they stand below each other */}
          <ol className="grid gap-y-7 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.step}>
                <h3
                  className={cn(
                    "arm display flex items-center gap-3 text-[1.375rem] [--arm-h:58px] lg:text-[1.5rem] lg:[--arm-h:72px]",
                    i === 0 ? "bg-brand text-white" : "bg-text-primary text-bg-primary",
                    i > 0 && "lg:arm-next"
                  )}
                >
                  <span className="font-semibold [font-stretch:100%]">{s.step}</span> {s.title}
                </h3>
                <p className="mt-4 max-w-[17rem] lg:pr-6">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-[68px] lg:py-[110px]">
        <div className="wrap">
          <h2 className="display display-2">Ready to Partner?</h2>
          <p className="lede mt-5 mb-8">
            Join the growing network of organizations investing in structured African tech talent.
          </p>
          <ApplyPartnershipButton />
        </div>
      </section>
    </main>
  );
}
