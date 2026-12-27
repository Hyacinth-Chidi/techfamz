import Link from "next/link";
import { Metadata } from "next";
import { Logo } from "@/components/brand/Logo";
import { NotFoundMessage } from "@/components/shared/NotFoundMessage";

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
      <NotFoundMessage />
    </main>
  );
}
