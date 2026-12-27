export default function MissionSection() {
  return (
    <section className="band-black py-[68px] lg:py-[110px]">
      <div className="wrap grid items-center gap-9 lg:grid-cols-[1.35fr_1fr] lg:gap-[60px]">
        {/* Each line starts further right, along the edge of the logo */}
        <h2 className="display text-[min(7.7vw,3.75rem)] whitespace-nowrap lg:text-[clamp(2.375rem,4.6vw,4.375rem)]">
          <span className="block">Empower Talent.</span>{" "}
          <span className="ml-[0.35em] block lg:ml-[0.83em]">Engineer Systems.</span>{" "}
          <span className="ml-[0.7em] block lg:ml-[1.66em]">Create Access.</span>
        </h2>

        <div>
          <p className="lede">
            Our mission is simple but ambitious: to design a platform that strengthens the identity,
            credibility, and global relevance of African tech talent.
          </p>
          <p className="mt-4">
            We are engineering systems that remove barriers between skilled developers and meaningful
            opportunities.
          </p>
          <p className="mt-5 text-text-muted">
            <span>Not noise.</span> <span>Not hype.</span>
          </p>
          <p className="text-[1.1875rem] font-[750] text-text-primary">But structure, access, and long-term value.</p>
        </div>
      </div>
    </section>
  );
}
