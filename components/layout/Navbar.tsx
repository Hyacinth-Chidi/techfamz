"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { MenuIcon } from "@/components/brand/MenuIcon";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Jobs", href: "/jobs" },
];

/** True until the visitor scrolls. */
function useAtTop() {
  const [atTop, setAtTop] = useState(true);
  useEffect(() => {
    const look = () => setAtTop(window.scrollY < 24);
    look();
    window.addEventListener("scroll", look, { passive: true });
    return () => window.removeEventListener("scroll", look);
  }, []);
  return atTop;
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const atTop = useAtTop();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  // On the home page the background of the hero goes on behind the header
  const clear = pathname === "/" && atTop && !menuOpen;

  useEffect(() => {
    if (!menuOpen) return;
    const close = () => setMenuOpen(false);
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      menuButton.current?.focus();
    };
    // On a wide screen the menu is gone, so the page may scroll again
    const wide = window.matchMedia("(min-width: 1024px)");
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    wide.addEventListener("change", close);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
      wide.removeEventListener("change", close);
    };
  }, [menuOpen]);

  return (
    <header className={cn("band-black sticky top-0 z-40 transition-[background-color] duration-200", clear && "bg-transparent!")}>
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
            <Link href="/contact">Start a project</Link>
          </Button>
        </div>

        <button
          ref={menuButton}
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          aria-label={menuOpen ? "Close the menu" : "Open the menu"}
          className="-mr-2.5 ml-auto grid size-12 cursor-pointer place-items-center text-text-primary lg:hidden"
        >
          <MenuIcon open={menuOpen} />
        </button>
      </div>

      {/* The phone menu fills the screen. "invisible" also keeps the keyboard out of it while it is closed. */}
      <div
        id="site-menu"
        className={cn(
          "band-black absolute inset-x-0 top-full h-[calc(100dvh-66px)] overflow-y-auto border-t border-border-glass transition-[opacity,visibility] duration-150 lg:hidden",
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        )}
      >
        <div className="wrap pt-2.5 pb-9">
          <nav aria-label="Menu">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className="display flex min-h-[68px] items-center border-b border-border-glass text-[1.875rem] aria-[current=page]:text-accent-blue-light"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center justify-between py-4">
            <span>Light or dark</span>
            <ThemeToggle />
          </div>
          <Button asChild size="lg" onClick={() => setMenuOpen(false)}>
            <Link href="/contact">Start a project</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
