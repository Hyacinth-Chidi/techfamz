import Link from "next/link";
import { StartBand } from "@/components/sections/StartBand";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta({
  title: "About Techfamz | Software Development Company in Nigeria",
  fullTitle: true,
  description: "Techfamz Limited engineers custom software for businesses and operates its own software products. Read how we work, where we come from and what we believe in.",
  path: "/about",
});

const FACTS = [
  ["Company", "Techfamz Limited"],
  ["Founded", "2024"],
  ["Based in", "Nigeria"],
];

/** The bars get longer with the years. */
const TIMELINE = [
  { year: "2024", width: "lg:w-[66%]", events: ["Founded as a developer community that grew to more than 500 members"] },
  { year: "2026", width: "lg:w-[83%]", events: ["Incorporated as Techfamz Limited", "First software products launched"] },
  { year: "2027", width: "", events: ["Software services open to businesses"] },
];

export default function AboutPage() {
  return (
    <main>
      <section className="band-black pt-11 pb-16 lg:pt-16 lg:pb-24">
        <div className="wrap">
          <h1 className="display display-1 max-w-[65rem]">Engineering Software That Moves Businesses Forward</h1>
          <p className="lede mt-6 max-w-[41rem]">
            Techfamz is a software development company. We engineer custom platforms for businesses, and we own and operate software products of our own.
          </p>
        </div>
      </section>

      <section className="py-[68px] lg:py-[110px]">
        <div className="wrap grid gap-7 lg:grid-cols-2 lg:gap-[60px]">
          <h2 className="display display-2">We operate what we build</h2>
          <div className="grid content-start gap-5">
            <p className="lede">Running our own products gives us first-hand experience of payments, security, uptime and customer support.</p>
            <p className="lede">We bring that experience to every client project. We design for the day after launch, because we live with that day ourselves.</p>
            <dl className="rows mt-3">
              {FACTS.map(([name, text]) => (
                <div key={name} className="grid grid-cols-[110px_1fr] gap-4 py-3 sm:grid-cols-[180px_1fr]">
                  <dt className="text-text-muted">{name}</dt>
                  <dd className="font-[650] text-text-primary">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="band-blue py-[68px] lg:py-[110px]">
        <div className="wrap">
          <h2 className="display display-2 mb-9 lg:mb-11">The Road So Far</h2>
          <ol className="grid gap-2.5">
            {TIMELINE.map((item) => (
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

      <section className="band-black py-[68px] lg:py-[110px]">
        <div className="wrap grid items-center gap-x-[60px] gap-y-8 lg:grid-cols-[1.5fr_1fr]">
          {/* Each line starts further in, like the steps of the logo */}
          <h2 className="display display-2 text-[clamp(1rem,5.5vw,3.5rem)] whitespace-nowrap lg:text-[clamp(2rem,3.7vw,3.25rem)]">
            <span className="block">Empowering minds. </span>
            <span className="ml-[0.8em] block">Engineering solutions. </span>
            <span className="ml-[1.6em] block">Shaping the continent.</span>
          </h2>
          <div>
            <p className="lede">We remain committed to the community we began with, through the Techfamz Journal and an open technology job board.</p>
            <p className="mt-6 flex flex-wrap gap-x-7 gap-y-3.5">
              <Link href="/blog" className="under">
                Read the Journal
              </Link>
              <Link href="/jobs" className="under">
                See tech jobs
              </Link>
            </p>
          </div>
        </div>
      </section>

      <StartBand title="Put your project in capable hands">Share your goals and we will respond with a clear approach, a defined scope and a transparent estimate.</StartBand>
    </main>
  );
}
