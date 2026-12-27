import { Metadata } from "next";
import { FactRows } from "@/components/shared/FactRows";

export const metadata: Metadata = {
  title: "About Techfamz — Vision, Mission & Legal Foundation",
  description:
    "Discover the vision, mission, and legal foundation behind Techfamz Limited — building a unified technology network for Africa.",
  openGraph: {
    title: "About Techfamz — Vision, Mission & Legal Foundation",
    description: "Discover the vision, mission, and legal foundation behind Techfamz Limited.",
    url: "https://www.techfamz.com/about",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Techfamz — Vision, Mission & Legal Foundation",
    description: "Discover the vision, mission, and legal foundation behind Techfamz Limited.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "/about",
  },
};

const pillars = [
  { title: "Credibility", description: "Established trust through proper governance and accountability." },
  { title: "Transparency", description: "Open operations ensuring stakeholder confidence." },
  { title: "Sustainability", description: "Long-term strategies for enduring impact." },
  { title: "Recognition", description: "Institutional acknowledgement and formal partnerships." },
];

/** The bars get longer with the years. */
const timeline = [
  { year: "2024", width: "lg:w-[66%]", events: ["Techfamz founded as a developer community", "Community grows to 500+ active members"] },
  { year: "2025", width: "lg:w-[83%]", events: ["Transition from community to structured ecosystem", "TID (Techfamz Identity) system announced"] },
  { year: "2026", width: "", events: ["Legal incorporation & partnership platform launch"] },
];

export default function AboutPage() {
  return (
    <main>
      <section className="band-black pt-11 pb-16 lg:pt-16 lg:pb-24">
        <div className="wrap">
          <h1 className="display display-1 max-w-[61rem]">Building the Infrastructure for African Tech Talent</h1>
          <p className="lede mt-6">
            From community roots to technology infrastructure — here is the story, the vision, and
            the foundation behind Techfamz.
          </p>
        </div>
      </section>

      <section className="py-[68px] lg:py-[110px]">
        <div className="wrap grid gap-7 lg:grid-cols-2 lg:gap-[60px]">
          <h2 className="display display-2">A Unified Technology Network for Africa</h2>
          <div className="grid content-start gap-5">
            <p className="lede">
              Africa holds extraordinary technical potential. Techfamz exists to help organize it.
            </p>
            <p className="lede">
              Our long-term vision is to become a recognized digital infrastructure layer where talent,
              innovation, and opportunity intersect seamlessly — locally and globally.
            </p>
            <p className="lede font-[750] text-text-primary">
              This is not just a platform. <br />
              It is the beginning of a technology movement.
            </p>
          </div>
        </div>
      </section>

      <section className="band-blue py-[68px] lg:py-[110px]">
        <div className="wrap">
          <h2 className="display display-2 mb-9 lg:mb-11">The Road So Far</h2>
          <ol className="grid gap-2.5">
            {timeline.map((item) => (
              <li
                key={item.year}
                className={`band-black cut grid content-center gap-x-5 gap-y-2 py-5 pr-20 pl-5 [--c:60px] lg:min-h-32 lg:grid-cols-[190px_1fr] lg:items-center lg:pr-32 lg:pl-7 lg:[--c:104px] ${item.width}`}
              >
                <span className="display display-2">{item.year}</span>
                <div className="grid gap-1">
                  {item.events.map((event) => (
                    <p key={event}>{event}</p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-[68px] lg:py-[110px]">
        <div className="wrap">
          <h2 className="display display-2 max-w-[54rem]">Built With Legitimacy. Built to Scale.</h2>
          <p className="lede mt-5 mb-11 max-w-[42rem]">
            Techfamz Limited is undergoing structured legal and organizational development to ensure
            durability, not temporary growth.
          </p>
          <FactRows items={pillars} />
        </div>
      </section>
    </main>
  );
}
