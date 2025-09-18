import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground",
        platinum:
          "border-transparent bg-platinum/20 text-platinum border-platinum/30",
        gold:
          "border-transparent bg-gemstones-gold/20 text-gemstones-gold border-gemstones-gold/30",
        silver:
          "border-transparent bg-gemstones-silver/20 text-gemstones-silver border-gemstones-silver/30",
        emerald:
          "border-transparent bg-gemstones-emerald/20 text-gemstones-emerald border-gemstones-emerald/30",
        sapphire:
          "border-transparent bg-gemstones-sapphire/20 text-gemstones-sapphire border-gemstones-sapphire/30",
        ruby:
          "border-transparent bg-gemstones-ruby/20 text-gemstones-ruby border-gemstones-ruby/30",
        diamond:
          "border-transparent bg-gemstones-diamond/20 text-gemstones-diamond border-gemstones-diamond/30",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
