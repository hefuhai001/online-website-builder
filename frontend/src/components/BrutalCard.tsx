// 粗野主义卡片容器：硬边阴影 + 多配色变体；MotionBrutalCard 为带 hover 抬升动画的版本。
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { motion, type HTMLMotionProps } from "framer-motion";
import { forwardRef, type HTMLAttributes } from "react";

const cardVariants = cva(
  "border-2 border-ink bg-paper p-6 transition-all",
  {
    variants: {
      variant: {
        default: "shadow-brutal hover:shadow-brutal-hover hover:-translate-x-0.5 hover:-translate-y-0.5",
        static: "shadow-brutal",
        secondary: "bg-acid shadow-brutal hover:shadow-brutal-hover hover:-translate-x-0.5 hover:-translate-y-0.5",
        accent: "bg-electric text-paper shadow-brutal hover:shadow-brutal-hover hover:-translate-x-0.5 hover:-translate-y-0.5",
        pop: "bg-pop text-paper shadow-brutal hover:shadow-brutal-hover hover:-translate-x-0.5 hover:-translate-y-0.5",
        outline: "bg-transparent shadow-brutal-sm",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BrutalCardProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

export const BrutalCard = forwardRef<HTMLDivElement, BrutalCardProps>(
  ({ className, variant, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(cardVariants({ variant, className }))}
        {...props}
      />
    );
  }
);
BrutalCard.displayName = "BrutalCard";

export const MotionBrutalCard = forwardRef<
  HTMLDivElement,
  Omit<HTMLMotionProps<"div">, "ref"> & { variant?: VariantProps<typeof cardVariants>["variant"]; hover?: boolean }
>(({ className, variant, hover = true, ...props }, ref) => {
  return (
    <motion.div
      ref={ref}
      whileHover={hover ? { x: -2, y: -2 } : undefined}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={cn(cardVariants({ variant, className }))}
      {...props}
    />
  );
});
MotionBrutalCard.displayName = "MotionBrutalCard";
