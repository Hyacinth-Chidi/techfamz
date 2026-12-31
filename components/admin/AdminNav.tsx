"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getAdminSidebarMetrics } from "@/app/admin/actions";
import { ADMIN_DATA_CHANGED } from "@/components/admin/run-action";
import { Logo } from "@/components/brand/Logo";
import { MenuIcon } from "@/components/brand/MenuIcon";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

type Metrics = Awaited<ReturnType<typeof getAdminSidebarMetrics>>;

const NOTHING: Metrics = { hiddenComments: 0, draftPosts: 0, draftJobs: 0, newEnquiries: 0 };
const MetricsContext = createContext<Metrics>(NOTHING);

/**
 * Loads the sidebar counts and shares them with every nav instance.
 * Reloads on navigation and after any successful admin action (runAction fires ADMIN_DATA_CHANGED).
 */
export function AdminMetricsProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [metrics, setMetrics] = useState<Metrics>(NOTHING);

  useEffect(() => {
    let cancelled = false;
    const load = () => {
      getAdminSidebarMetrics()
        .then((m) => !cancelled && setMetrics(m))
        .catch(() => {});
    };
    load();
    window.addEventListener(ADMIN_DATA_CHANGED, load);
    return () => {
      cancelled = true;
      window.removeEventListener(ADMIN_DATA_CHANGED, load);
    };
  }, [pathname]);

  return <MetricsContext.Provider value={metrics}>{children}</MetricsContext.Provider>;
}

type NavItem = {
  href: string;
  label: string;
  exact?: boolean;
  count?: (m: Metrics) => number;
  countLabel?: string;
};

const NAV: { section?: string; items: NavItem[] }[] = [
  {
    items: [
      { href: "/admin", label: "Dashboard", exact: true },
      { href: "/admin/enquiries", label: "Enquiries", count: (m) => m.newEnquiries, countLabel: "new" },
    ],
  },
  {
    section: "Company",
    items: [
      { href: "/admin/products", label: "Products" },
      { href: "/admin/services", label: "Services" },
    ],
  },
  {
    section: "Content",
    items: [
      { href: "/admin/posts", label: "Posts", count: (m) => m.draftPosts, countLabel: "drafts" },
      { href: "/admin/writer", label: "AI Writer" },
      { href: "/admin/comments", label: "Comments", count: (m) => m.hiddenComments, countLabel: "hidden" },
      { href: "/admin/jobs", label: "Jobs", count: (m) => m.draftJobs, countLabel: "drafts" },
    ],
  },
  {
    section: "System",
    items: [
      { href: "/admin/analytics", label: "Analytics" },
      { href: "/admin/settings", label: "Settings" },
    ],
  },
];

function isActive(pathname: string, item: NavItem) {
  if (item.exact) return pathname === item.href;
  // The post editor lives under /admin/editor but belongs to Posts
  if (item.href === "/admin/posts" && pathname.startsWith("/admin/editor")) return true;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

const ROW = "flex min-h-11 items-center text-[0.96875rem] font-medium text-text-muted transition-colors hover:text-text-primary";

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const metrics = useContext(MetricsContext);

  return (
    <nav className="grid gap-6" aria-label="Admin">
      {NAV.map((group, gi) => (
        <ul key={gi} aria-label={group.section}>
          {group.items.map((item) => {
            const active = isActive(pathname, item);
            const count = item.count?.(metrics) ?? 0;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={cn(ROW, "mr-4 justify-between gap-3", active ? "arm bg-brand pl-[22px]! text-white [--arm-h:44px]" : "pr-[46px] pl-[22px] outline-offset-[-3px]")}
                >
                  <span className="truncate">{item.label}</span>
                  {count > 0 && (
                    <span className={cn("tabular-nums", !active && "text-accent-blue-light")} title={`${count} ${item.countLabel}`}>
                      {count}
                      <span className="sr-only"> {item.countLabel}</span>
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      ))}
    </nav>
  );
}

/** Everything in the black menu: on the side of a wide screen, or in the sheet on a phone. */
function MenuContents({ footer, onNavigate }: { footer: React.ReactNode; onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col">
      <div className="px-[22px] pt-[26px] pb-7">
        <Link href="/admin" onClick={onNavigate} className="inline-block">
          <Logo />
          <span className="sr-only"> Admin</span>
        </Link>
      </div>
      <div className="flex-1 overflow-y-auto pb-6">
        <NavLinks onNavigate={onNavigate} />
      </div>
      <div className="border-t border-border-glass py-3">
        <a href="/" target="_blank" rel="noopener noreferrer" className={cn(ROW, "px-[22px] outline-offset-[-3px]")}>
          View live site
        </a>
        {footer}
      </div>
    </div>
  );
}

/** Desktop sidebar contents (the <aside> wrapper lives in the layout). */
export function AdminSidebar({ footer }: { footer: React.ReactNode }) {
  return <MenuContents footer={footer} />;
}

/** Mobile menu: a slide-in sheet with the same navigation. */
export function AdminMobileNav({ footer }: { footer: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="-mr-2.5 grid size-12 cursor-pointer place-items-center text-text-primary" aria-label="Open the menu">
        <MenuIcon />
      </SheetTrigger>
      <SheetContent
        side="left"
        className="band-black w-[280px]! gap-0 border-0 p-0"
        // By itself the sheet skips links and starts at the light and dark button
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          (e.currentTarget as HTMLElement).querySelector("a")?.focus();
        }}
      >
        <SheetTitle className="sr-only">Admin menu</SheetTitle>
        <MenuContents footer={footer} onNavigate={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}
