import Link from "next/link";
import HomeBadge from "@/components/layout/HomeBadge";
import { LogoMark } from "@/components/brand/Logo";
import { LOGO_BLUE, WORD_FAMZ, WORD_TECH } from "@/lib/brand/logo";
import { getCatalog } from "@/lib/catalog/store";
import { CONTACT_EMAIL } from "@/lib/site";

type FooterLink = { label: string; href: string };

const COMPANY: FooterLink[] = [
  { label: "About", href: "/about" },
  { label: "Start a project", href: "/contact" },
];
const FOLLOW: FooterLink[] = [
  { label: "Blog", href: "/blog" },
  { label: "Tech jobs", href: "/jobs" },
  { label: "WhatsApp Community", href: "https://chat.whatsapp.com/KLihH50meiH8XxvjGsS1cf" },
  { label: "X", href: "https://twitter.com/techfamz" },
  { label: "LinkedIn", href: "https://linkedin.com/company/techfamz" },
  { label: "GitHub", href: "https://github.com/techfamz" },
  { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
];

const linkClass = "inline-block py-1.5 break-words transition-colors duration-150 hover:text-text-primary hover:underline hover:underline-offset-4";

function Column({ title, links, className }: { title: string; links: FooterLink[]; className?: string }) {
  if (links.length === 0) return null;
  return (
    <div className={className}>
      <h3 className="mb-3 text-[0.96875rem] font-bold tracking-normal">{title}</h3>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            {link.href.startsWith("/") ? (
              <Link href={link.href} className={linkClass}>
                {link.label}
              </Link>
            ) : (
              <a href={link.href} {...(link.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })} className={linkClass}>
                {link.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function Footer() {
  const { services, products } = await getCatalog();
  return (
    <footer className="band-black overflow-hidden pt-16 lg:pt-[84px]">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 pb-16 text-[0.96875rem] lg:grid-cols-[1.5fr_1.25fr_1fr_1.1fr] lg:gap-11">
          <div className="col-span-2 max-w-[21rem] lg:col-span-1">
            <Link href="/" className="mb-5 inline-block">
              <LogoMark className="w-14" />
              <span className="sr-only">Techfamz</span>
            </Link>
            <p>Techfamz is a software development company in Nigeria, engineering custom platforms for businesses and operating products of its own.</p>
            <p className="mt-5">Empowering minds. Engineering solutions. Shaping the continent.</p>
          </div>

          <Column title="Services" links={services.map((s) => ({ label: s.name, href: `/services/${s.slug}` }))} className="max-lg:col-span-2" />
          <div className="grid content-start gap-7">
            <Column title="Products" links={products.map((p) => ({ label: p.name, href: `/products/${p.slug}` }))} />
            <Column title="Company" links={COMPANY} />
          </div>
          <Column title="Read and follow" links={FOLLOW} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 pb-8">
          <p className="text-sm text-text-muted">© {new Date().getFullYear()} Techfamz Limited</p>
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
