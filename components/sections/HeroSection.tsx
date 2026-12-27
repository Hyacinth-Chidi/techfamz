import Link from "next/link";
import { LOGO_BLUE, MARK_T, MARK_TAIL } from "@/lib/brand/logo";

export default function HeroSection() {
  return (
    <section id="hero" className="band-black overflow-x-clip">
      <div className="wrap grid items-center gap-5 pt-9 pb-14 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)] lg:gap-6 lg:pt-11 lg:pb-[84px]">
        <div>
          <h1 className="display display-1">Engineering the Future of African Technology</h1>
          <p className="lede mt-6">
            Techfamz is building a structured technology ecosystem designed to unify developers, engineers,
            and forward-thinking companies across Africa and beyond.
          </p>
          <p className="mt-4 max-w-[34rem] text-text-muted">
            What began as a community is evolving into digital infrastructure — built for talent, built for
            opportunity, built for scale.
          </p>
          <div className="mt-7 flex flex-wrap items-baseline gap-x-7 gap-y-2.5">
            <Link href="#shift" className="under">
              Explore the Vision
            </Link>
            <span className="text-text-muted">500+ Community Members Across Africa</span>
          </div>
        </div>

        <HeroMark />
      </div>
    </section>
  );
}

/** The giant mark. Its blue arm, longer than in the logo, is the main link of the page. Text inside it follows the size of the mark. */
function HeroMark() {
  return (
    <div className="@container relative mt-3 aspect-[590/332] w-[112%] max-w-[620px] lg:mt-10 lg:w-[118%] lg:max-w-none">
      <svg viewBox="118 191 590 332" className="absolute inset-0 size-full" aria-hidden="true" focusable="false">
        <path d={MARK_T} fill="#ffffff" />
        <path d={MARK_TAIL} fill={LOGO_BLUE} />
      </svg>
      <Link
        href="/identity/claim"
        className="group absolute top-[29.97%] left-[37.63%] flex h-[18.83%] w-[60.34%] items-center pl-[3.4cqw] text-[4.6cqw] leading-none font-bold whitespace-nowrap text-white before:absolute before:inset-x-0 before:-inset-y-1.5 sm:text-[2.97cqw]"
      >
        <svg viewBox="340 290.5 356 62.5" className="absolute inset-0 size-full" aria-hidden="true" focusable="false">
          <path
            d="M343 290.5H690Q699 290.5 693 297L644 349Q640.5 353 636 353H343Q340 353 340 350V293.5Q340 290.5 343 290.5Z"
            className="fill-brand transition-colors duration-150 group-hover:fill-brand-hover"
          />
        </svg>
        <span className="relative">
          Claim Your <span className="max-sm:hidden">Developer </span>TID
        </span>
      </Link>
    </div>
  );
}
