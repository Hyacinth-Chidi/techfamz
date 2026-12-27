import { Logo, LogoMark } from "@/components/brand/Logo";

/**
 * The page for signing in, a forgotten password and a new password: the form, and on wide screens
 * a blue block with the mark as a watermark beside it.
 */
export function AuthCard({
  title,
  description,
  children,
  footer,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <main className="grid min-h-dvh bg-bg-primary min-[901px]:grid-cols-[1.1fr_1fr]">
      <div className="band-blue cut grid place-items-center p-12 [--c:150px] max-[900px]:hidden" aria-hidden="true">
        <LogoMark plain className="w-[min(76%,620px)] opacity-[0.16]" />
      </div>

      <div className="flex w-full max-w-[500px] flex-col px-5 py-11 min-[901px]:justify-center min-[901px]:p-12">
        <div className="mb-11 min-[901px]:hidden">
          <Logo />
        </div>
        <h1 className="display text-[clamp(2rem,3.4vw,2.875rem)]">{title}</h1>
        {description && <p className="mt-3">{description}</p>}
        <div className="mt-8">{children}</div>
        {footer && <div className="mt-9">{footer}</div>}
      </div>
    </main>
  );
}

export function AuthAlert({ tone, children }: { tone: "error" | "success"; children: React.ReactNode }) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={
        tone === "error"
          ? "mb-6 border-[1.5px] border-danger px-4 py-3 font-medium text-danger"
          : "mb-6 bg-accent-blue-glow-soft px-4 py-3 font-medium text-text-primary"
      }
    >
      {children}
    </div>
  );
}
