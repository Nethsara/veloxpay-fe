import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "touch-target inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold ring-offset-background transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary-light active:scale-[0.98] shadow-card rounded-2xl",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-card rounded-2xl",
        outline: "border border-border bg-card text-foreground hover:bg-muted shadow-card rounded-2xl",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 shadow-card rounded-2xl",
        ghost: "hover:bg-muted rounded-2xl",
        link: "text-primary underline-offset-4 hover:underline rounded-2xl",
        // Modern Lykke-style variants
        primary: "bg-primary text-primary-foreground hover:bg-primary-light active:scale-[0.98] shadow-elevated rounded-2xl font-semibold border-0",
        success: "bg-success text-success-foreground hover:bg-success/90 shadow-card rounded-2xl",
        warning: "bg-warning text-warning-foreground hover:bg-warning/90 shadow-card rounded-2xl",
        floating: "bg-card text-card-foreground shadow-elevated hover:shadow-floating border border-border/30 backdrop-blur-sm rounded-2xl",
        dark: "bg-foreground text-background hover:bg-foreground/90 shadow-elevated rounded-2xl font-semibold",
      },
      size: {
        default: "h-12 px-6 py-3 text-sm",
        sm: "h-10 px-4 py-2 text-sm rounded-xl",
        lg: "h-14 px-8 py-4 text-base rounded-2xl",
        xl: "h-16 px-10 py-5 text-lg rounded-2xl",
        icon: "h-12 w-12 rounded-2xl",
        "icon-sm": "h-10 w-10 rounded-xl",
        "icon-lg": "h-14 w-14 rounded-2xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
