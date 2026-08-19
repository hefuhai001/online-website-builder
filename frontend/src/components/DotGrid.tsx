import { cn } from "@/lib/utils";

interface DotGridProps {
  className?: string;
  color?: string;
  size?: number;
}

export function DotGrid({ className, color = "var(--color-ink)", size = 20 }: DotGridProps) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 opacity-10", className)}
      style={{
        backgroundImage: `radial-gradient(circle, ${color} 1.5px, transparent 1.5px)`,
        backgroundSize: `${size}px ${size}px`,
      }}
    />
  );
}
