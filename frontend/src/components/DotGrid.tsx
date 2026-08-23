// 半调圆点网格背景装饰（CSS radial-gradient 生成），pointer-events 穿透，不影响交互。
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
