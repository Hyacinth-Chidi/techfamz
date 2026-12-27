import Link from "next/link";
import { Button } from "@/components/ui/button";

/** The words of the 404 page, with and without the site's header around them. */
export function NotFoundMessage() {
  return (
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
  );
}
