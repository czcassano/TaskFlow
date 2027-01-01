import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 cursor-default",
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
        ion: "border-transparent bg-ion-500/10 text-ion-500 hover:bg-ion-500/20",
        success: "border-transparent bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20",
        warning: "border-transparent bg-amber-500/10 text-amber-600 dark:text-amber-400 hover:bg-amber-500/20",
        glass: "border border-white/20 bg-white/10 dark:bg-black/10 backdrop-blur-md text-foreground shadow-sm hover:bg-white/20 dark:hover:bg-white/5",
        glow: "border-transparent bg-ion-500 text-white shadow-[0_0_15px_rgba(66,88,161,0.5)] animate-pulse-slow",
        brutal: "border-2 border-foreground bg-background text-foreground shadow-[2px_2px_0_0_currentColor] hover:translate-y-[2px] hover:shadow-none",
        gradient: "border-transparent bg-gradient-to-r from-ion-400 via-ion-500 to-ion-600 text-white bg-[length:300%_auto] animate-gradient",
        neon: "border border-ion-400 bg-transparent text-ion-500 shadow-[0_0_10px_rgba(66,88,161,0.3)] hover:shadow-[0_0_20px_rgba(66,88,161,0.6)] hover:bg-ion-500/10",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
