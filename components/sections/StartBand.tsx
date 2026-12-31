import Link from "next/link";
import { Button } from "@/components/ui/button";

/** The end of a page: a blue slab with the way to the form. Its end moves 358 across in 440 down, the angle of the logo. */
export function StartBand({ title, children, href = "/contact" }: { title: string; children: React.ReactNode; href?: string }) {
  return (
    <section className="band-blue cut grid items-center pt-16 pb-24 [--c:75px] lg:min-h-[440px] lg:py-10 lg:[clip-path:polygon(0_0,calc(100%-70px)_0,calc(100%-428px)_100%,0_100%)]">
      <div className="wrap">
        <h2 className="display display-2 max-w-[48rem] lg:pr-10">{title}</h2>
        <p className="lede mt-4 lg:max-w-[37.5rem]">{children}</p>
        <Button asChild variant="light" size="lg" className="mt-7">
          <Link href={href}>Start a project</Link>
        </Button>
      </div>
    </section>
  );
}
