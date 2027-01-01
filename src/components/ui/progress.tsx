"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  max?: number;
  indicatorClassName?: string;
  showValue?: boolean;
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value = 0, max = 100, indicatorClassName, showValue = true, ...props }, ref) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

    return (
      <div className="relative w-full flex flex-col gap-2">
        {showValue && (
          <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <span>Progress</span>
            <motion.span
              key={percentage}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-foreground"
            >
              {Math.round(percentage)}%
            </motion.span>
          </div>
        )}
        <div
          ref={ref}
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={max}
          className={cn(
            "relative h-3 w-full overflow-hidden rounded-full bg-secondary/50 shadow-inner",
            className
          )}
          {...props}
        >
          <motion.div
            className={cn("relative h-full w-full rounded-full bg-ion-500", indicatorClassName)}
            initial={{ x: "-100%" }}
            animate={{ x: `-${100 - percentage}%` }}
            transition={{ type: "spring", stiffness: 60, damping: 15 }}
          >
            {/* Animated shimmer overlay */}
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />

            {/* Glowing head indicator */}
            <div className="absolute right-0 top-0 bottom-0 w-4 bg-gradient-to-l from-white/50 to-transparent rounded-r-full blur-[1px]" />
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
          </motion.div>
        </div>
      </div>
    );
  }
);
Progress.displayName = "Progress";

export { Progress };
