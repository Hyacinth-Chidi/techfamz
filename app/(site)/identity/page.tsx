import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FactRows } from "@/components/shared/FactRows";
import { SampleCard } from "@/components/tid/SampleCard";

export const metadata: Metadata = {
  title: "Techfamz Identity (TID) — Your Developer Passport",
  description:
    "Get verified and recognized in the African tech ecosystem with the Techfamz Identity (TID) system.",
  openGraph: {
    title: "Techfamz Identity (TID) — Your Developer Passport",
    description: "Get verified and recognized in the African tech ecosystem with the Techfamz Identity (TID) system.",
    url: "https://www.techfamz.com/identity",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Techfamz Identity (TID) — Your Developer Passport",
    description: "Get verified and recognized in the African tech ecosystem with the Techfamz Identity (TID) system.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "/identity",
  },
};

const features = [
  {
    title: "Establish Credibility",
    description: "Your TID serves as proof of membership in a structured, verified developer network.",
  },
  {
    title: "Enable Talent Discovery",
    description: "Companies can search, filter, and discover you through the Techfamz network using your TID.",
  },
  {
    title: "Connect with Companies",
    description: "Your identity bridges the gap between your skills and organizations looking for talent.",
  },
  {
    title: "Unlock Ecosystem Privileges",
    description: "Access exclusive opportunities, events, and resources reserved for verified TID holders.",
  },
  {
    title: "Permanent & Secure",
    description: "Your TID is unique and permanent — a verifiable identity that grows with your career.",
  },
  {
    title: "Global Recognition",
    description: "Be part of Africa's most structured developer network, recognized locally and globally.",
  },
];

export default function IdentityPage() {
  return (
    <main>
      <section className="band-blue pt-11 pb-16 lg:pt-[78px] lg:pb-24">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-[60px]">
          <div>
            <h1 className="display display-1">One Identity. Verified. Recognized.</h1>
            <p className="lede mt-6 mb-8">
              Introducing <strong className="font-bold">TID</strong> — Techfamz Identity Number.
              A unique developer identity within the Techfamz ecosystem.
            </p>
            <Button size="lg" variant="light" asChild>
              <Link href="/identity/claim">Claim Your TID</Link>
            </Button>
          </div>
          <SampleCard label="Developer Identity" note="Your verified, unique, and permanent identity in the Techfamz network." />
        </div>
      </section>

      <section className="py-[68px] lg:py-[110px]">
        <div className="wrap">
          <h2 className="display display-2">More Than a Number</h2>
          <p className="lede mt-5 mb-11">
            TID is a professional identity within a growing technology network.
          </p>
          <FactRows items={features} />
          <div className="mt-11 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Button size="lg" asChild>
              <Link href="/identity/claim">Get Started — Claim Your TID</Link>
            </Button>
            <p>Free forever. Takes 30 seconds.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
