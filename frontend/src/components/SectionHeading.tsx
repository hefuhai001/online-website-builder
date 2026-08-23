// 章节标题：可选 tag 小标签、highlight 高亮词、description 描述，支持左对齐 / 居中。
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  tag?: string;
  title: React.ReactNode;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  tag,
  title,
  highlight,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {tag && (
        <span className="mb-4 inline-block border-2 border-ink bg-acid px-2 py-1 font-display text-xs font-bold uppercase tracking-widest text-ink">
          {tag}
        </span>
      )}
      <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-ink md:text-4xl lg:text-5xl">
        {title}{" "}
        {highlight && (
          <span className="relative inline-block">
            <span className="relative z-10">{highlight}</span>
            <span className="absolute bottom-1 left-0 right-0 h-3 bg-acid/80 -z-0" />
          </span>
        )}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-subtle md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
