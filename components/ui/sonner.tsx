"use client"

import { Toaster as Sonner, type ToasterProps } from "sonner"

/** Short messages after an action: ink on the page, red when something went wrong. */
const Toaster = (props: ToasterProps) => (
  <Sonner
    style={
      {
        "--normal-bg": "var(--text-primary)",
        "--normal-text": "var(--bg-primary)",
        "--normal-border": "var(--text-primary)",
        "--border-radius": "0px",
        "--width": "380px",
      } as React.CSSProperties
    }
    toastOptions={{
      classNames: {
        toast: "font-sans! text-[0.9375rem]! gap-3! p-4! shadow-none!",
        title: "font-[650]! leading-snug!",
        error: "border-[#c81e1e]! bg-[#c81e1e]! text-white!",
        actionButton: "h-8! bg-transparent! px-1! text-[0.9375rem]! font-[650]! text-inherit! underline! underline-offset-4!",
        closeButton: "rounded-none! border-border-glass-hover! bg-bg-card! text-text-primary!",
      },
    }}
    {...props}
  />
)

export { Toaster }
