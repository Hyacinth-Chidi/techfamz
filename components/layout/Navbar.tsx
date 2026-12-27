"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "About", href: "/about" },
  { label: "TID Passport", href: "/identity" },
  { label: "Partners", href: "/partners" },
  { label: "Tech Jobs", href: "/jobs" },
  { label: "Blog", href: "/blog" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="band-black sticky top-0 z-40">
      <div className="wrap flex h-[66px] items-center gap-6 lg:h-20">
        <Link href="/" onClick={() => setMenuOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label="Main" className="ml-auto hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className="border-b-2 border-transparent pt-1.5 pb-1 text-[0.9375rem] font-medium text-text-secondary transition-colors duration-150 hover:text-text-primary aria-[current=page]:border-brand aria-[current=page]:text-text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Button asChild>
            <Link href="/identity/claim">Claim Your TID</Link>
          </Button>
        </div>

        <button
          ref={menuButton}
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          className="-mr-3 ml-auto h-11 cursor-pointer px-3 font-[650] text-text-primary lg:hidden"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* Phone menu. "invisible" also keeps the keyboard out of it while it is closed. */}
      <div
        id="site-menu"
        className={cn(
          "band-black absolute inset-x-0 top-full max-h-[calc(100dvh-66px)] overflow-y-auto border-y border-border-glass transition-[opacity,visibility] duration-150 lg:hidden",
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        )}
      >
        <div className="wrap pt-2 pb-7">
          <nav aria-label="Menu">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className="display display-3 flex min-h-14 items-center border-b border-border-glass aria-[current=page]:text-accent-blue-light"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center justify-between py-3">
            <span>Theme Mode</span>
            <ThemeToggle />
          </div>
          <Button asChild size="lg" onClick={() => setMenuOpen(false)}>
            <Link href="/identity/claim">Claim Your TID</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
