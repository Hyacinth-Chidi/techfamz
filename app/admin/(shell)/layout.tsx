import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import LogoutButton from "@/components/shared/LogoutButton";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { Logo } from "@/components/brand/Logo";
import { AdminMetricsProvider, AdminMobileNav, AdminSidebar } from "@/components/admin/AdminNav";
import { ConfirmProvider } from "@/components/admin/ConfirmProvider";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminShellLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/admin/login");
  }

  const email = session.user?.email ?? "";

  const accountFooter = (
    <>
      <div className="flex items-center gap-2 pr-3 pl-[22px]">
        <p className="min-w-0 flex-1 truncate text-sm text-text-muted" title={email}>
          {email}
        </p>
        <ThemeToggle />
      </div>
      <LogoutButton />
    </>
  );

  return (
    <AdminMetricsProvider>
      <ConfirmProvider>
        <div className="flex min-h-dvh flex-col bg-bg-primary md:flex-row">
          <aside className="band-black sticky top-0 hidden h-dvh w-[232px] shrink-0 md:block">
            <AdminSidebar footer={accountFooter} />
          </aside>

          <header className="band-black sticky top-0 z-40 flex h-[66px] shrink-0 items-center justify-between px-5 md:hidden">
            <Link href="/admin">
              <Logo />
              <span className="sr-only"> Admin</span>
            </Link>
            <AdminMobileNav footer={accountFooter} />
          </header>

          <main className="w-full max-w-[1210px] min-w-0 flex-1 px-5 pt-7 pb-14 text-[0.96875rem] leading-normal md:px-8 md:pt-9 lg:px-11 lg:pb-16">
            {children}
          </main>
        </div>
        <Toaster position="bottom-right" richColors closeButton />
      </ConfirmProvider>
    </AdminMetricsProvider>
  );
}
