import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

/*
 * Main actions are arms: a bar with its right end cut, like the logo. Use one in each section.
 * Other actions are underlined text ("outline"). Sizes set --arm-h, because the cut follows the height.
 */
const arm = "arm justify-start"

const buttonVariants = cva(
  "group/button inline-flex h-(--arm-h) shrink-0 cursor-pointer items-center justify-center gap-2 font-[650] whitespace-nowrap transition-colors duration-150 select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: `${arm} bg-brand text-white hover:bg-brand-hover`,
        light: `${arm} bg-white text-black [--arm-focus:#000000] hover:bg-[#dbe7ff]`,
        ink: `${arm} bg-text-primary text-bg-primary [--arm-focus:#7ba9ff] hover:bg-text-secondary`,
        destructive: `${arm} bg-[#c81e1e] text-white hover:bg-[#a31515]`,
        outline: "under",
        secondary: "bg-bg-secondary px-4 text-text-primary hover:bg-border-glass",
        ghost: "px-3 text-text-primary hover:bg-text-primary/8",
        link: "text-accent-blue-light underline-offset-4 hover:underline",
      },
      size: {
        default: "text-[0.96875rem] [--arm-h:46px]",
        xs: "text-sm [--arm-h:36px]",
        sm: "text-[0.90625rem] [--arm-h:40px]",
        // Slimmer on the narrowest phones, where the longest button would not fit
        lg: "text-base [--arm-h:52px] max-[350px]:text-[0.90625rem] max-[350px]:[--arm-h:46px]",
        icon: "size-11 px-0 [--arm-h:44px]",
        "icon-sm": "size-10 px-0 [--arm-h:40px]",
        "icon-xs": "size-8 px-0 [--arm-h:32px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
