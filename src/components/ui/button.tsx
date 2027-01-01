import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { motion, useMotionValue, useSpring, useTransform, type HTMLMotionProps } from "framer-motion";
const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        ion: "bg-gradient-to-r from-ion-500 to-ion-600 text-white hover:from-ion-600 hover:to-ion-700 shadow-lg shadow-ion-500/25",
        glass: "bg-black/5 dark:bg-white/10 backdrop-blur-md border border-black/10 dark:border-white/20 text-foreground hover:bg-black/10 dark:hover:bg-white/20 shadow-sm",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        xl: "h-14 rounded-xl px-10 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export interface MotionButtonProps extends HTMLMotionProps<"button"> {
  children?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }), "active:scale-[0.98] transition-transform")}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";



// --------------------------------------------------------------------------------
// 4. Elastic Physics Button
// --------------------------------------------------------------------------------
const ElasticButton = React.forwardRef<HTMLButtonElement, MotionButtonProps>(
  ({ className, children, ...props }, ref) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const xSpring = useSpring(x, { stiffness: 300, damping: 10 });
    const ySpring = useSpring(y, { stiffness: 300, damping: 10 });

    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const hX = (e.clientX - rect.left - rect.width / 2) * 0.4;
      const hY = (e.clientY - rect.top - rect.height / 2) * 0.4;
      x.set(hX);
      y.set(hY);
    };

    const handleMouseLeave = () => {
      x.set(0);
      y.set(0);
    };

    return (
      <motion.button
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ x: xSpring, y: ySpring }}
        whileTap={{ scale: 0.9 }}
        className={cn(
          "relative inline-flex h-14 items-center justify-center rounded-full bg-[#E5E7EB] px-8 font-semibold text-[#030712] shadow-sm transition-colors hover:bg-white",
          className
        )}
        {...props}
      >
        <div className="absolute inset-0 rounded-full shadow-[inset_0_-4px_8px_rgba(0,0,0,0.1),inset_0_4px_8px_rgba(255,255,255,0.8)] pointer-events-none" />
        <span className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap pointer-events-none">{children}</span>
      </motion.button>
    );
  }
);
ElasticButton.displayName = "ElasticButton";

export {
  Button,
  buttonVariants,

  ElasticButton,
};
