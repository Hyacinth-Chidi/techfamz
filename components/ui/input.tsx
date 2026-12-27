import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-[52px] w-full min-w-0 border-[1.5px] border-border-glass-hover bg-bg-card px-4 text-[1.0625rem] text-text-primary transition-colors file:inline-flex file:h-full file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-text-muted hover:border-text-secondary focus-visible:border-brand focus-visible:outline-offset-0 aria-invalid:border-danger disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Input }
