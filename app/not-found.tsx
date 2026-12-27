import Link from "next/link";
import { Metadata } from "next";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "404: Page Not Found",
  description: "The page you are looking for does not exist or has been moved.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="band-black flex min-h-dvh flex-col">
      <div className="wrap flex h-[66px] items-center lg:h-20">
        <Link href="/">
          <Logo />
        </Link>
      </div>
      <div className="wrap grid flex-1 content-center gap-x-[60px] gap-y-4 py-14 lg:grid-cols-[auto_1fr] lg:items-center">
        <p className="display text-[clamp(6.5rem,24vw,19rem)] leading-[0.8] text-brand select-none">404</p>
        <div>
          <h1 className="display display-2">Page not found</h1>
          <p className="lede mt-4 mb-8 max-w-[26rem]">
            We couldn&apos;t find the page you&apos;re looking for. It might have been moved, deleted, or perhaps never existed.
          </p>
          <Button asChild size="lg">
            <Link href="/">Return Home</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
