import { FactRows } from "@/components/shared/FactRows";

const items = [
  {
    title: "Developers gain recognition",
    description: "Verified identities and portfolios that showcase real capability.",
  },
  {
    title: "Engineers gain visibility",
    description: "A structured stage where skills are seen by the right organizations.",
  },
  {
    title: "Companies gain access",
    description: "Credible, vetted talent connected through a trusted network.",
  },
  {
    title: "Innovation gains structure",
    description: "From scattered efforts to organized, scalable technology solutions.",
  },
];

export default function ShiftSection() {
  return (
    <section id="shift" className="scroll-mt-[66px] py-[68px] lg:scroll-mt-20 lg:py-[110px]">
      <div className="wrap">
        <h2 className="display display-2 max-w-[56rem]">From Community to Technology Infrastructure</h2>
        <p className="lede mt-5 mb-11">
          Techfamz is no longer just a discussion group. We are constructing a verified, structured, and scalable digital network.
        </p>
        <FactRows items={items} />
        <p className="lede mt-11 max-w-[51rem]">
          <strong className="font-bold text-text-primary">A deliberate transformation</strong> — from informal gatherings to a structured ecosystem powering African tech careers.
        </p>
      </div>
    </section>
  );
}
