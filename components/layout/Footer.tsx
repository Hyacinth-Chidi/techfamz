import Link from "next/link";
import HomeBadge from "@/components/layout/HomeBadge";
import { LogoMark } from "@/components/brand/Logo";
import { LOGO_BLUE, WORD_FAMZ, WORD_TECH } from "@/lib/brand/logo";

type FooterLink = { label: string; href: string; badge?: string };

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Platform",
    links: [
      { label: "Home", href: "/" },
      { label: "Developer TID", href: "/identity" },
      { label: "Claim Passport", href: "/identity/claim", badge: "Live" },
      { label: "Articles & Insights", href: "/blog" },
      { label: "Tech Jobs", href: "/jobs" },
      { label: "Partner With Us", href: "/partners" },
    ],
  },
  {
    title: "Ecosystem",
    links: [
      { label: "About & Vision", href: "/about" },
      { label: "WhatsApp Community", href: "https://chat.whatsapp.com/KLihH50meiH8XxvjGsS1cf" },
      { label: "Admin Portal", href: "/admin/login" },
    ],
  },
  {
    title: "Follow",
    links: [
      { label: "X", href: "https://twitter.com/techfamz" },
      { label: "LinkedIn", href: "https://linkedin.com/company/techfamz" },
      { label: "GitHub", href: "https://github.com/techfamz" },
      { label: "contact@techfamz.com", href: "mailto:contact@techfamz.com" },
    ],
  },
];

const linkClass = "inline-block py-1.5 transition-colors duration-150 hover:text-text-primary hover:underline hover:underline-offset-4";

export default function Footer() {
  return (
    <footer className="band-black overflow-hidden pt-16 lg:pt-[84px]">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 pb-16 text-[0.96875rem] lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-11">
          <div className="col-span-2 max-w-[21rem] lg:col-span-1">
            <Link href="/" className="mb-5 inline-block">
              <LogoMark className="w-14" />
              <span className="sr-only">Techfamz</span>
            </Link>
            <p>
              Engineering the unified digital infrastructure for African tech talent, verified developer identity, and company collaboration.
            </p>
            <p className="mt-5">Empowering minds. Engineering solutions. Shaping the continent.</p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="mb-3 text-[0.96875rem] font-bold tracking-normal">{column.title}</h3>
              <ul>
                {column.links.map((link) => (
                  <li key={link.href}>
                    {link.href.startsWith("http") ? (
                      <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {link.label}
                      </a>
                    ) : link.href.startsWith("mailto:") ? (
                      <a href={link.href} className={linkClass}>
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href} className={linkClass}>
                        {link.label}
                      </Link>
                    )}
                    {link.badge && <span className="ml-2 text-sm font-[650] text-accent-blue-light">{link.badge}</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 pb-8">
          <p className="text-sm text-text-muted">
            © {new Date().getFullYear()} Techfamz Limited. Built for African tech excellence.
          </p>
          <HomeBadge />
        </div>
      </div>

      {/* The name across the whole width, cut off by the end of the page */}
      <svg viewBox="-14 0 509 58" className="-mb-[2.2%] block h-auto w-full" aria-hidden="true" focusable="false">
        <path d={WORD_TECH} fill="#ffffff" fillRule="evenodd" />
        <path d={WORD_FAMZ} fill={LOGO_BLUE} fillRule="evenodd" />
      </svg>
    </footer>
  );
}
