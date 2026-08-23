// 滚动进入视口时逐字「模糊 → 清晰」渐显的文字动效（IntersectionObserver 触发）。
// 注：旧版设计遗留组件，当前页面未引用。
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
}

export function BlurText({ text, className = "", delay = 0, duration = 0.05 }: BlurTextProps) {
  const words = text.split(" ");
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={`inline-flex flex-wrap ${className}`}>
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-flex mr-[0.25em]">
          {word.split("").map((char, charIndex) => (
            <motion.span
              key={charIndex}
              initial={{ opacity: 0, filter: "blur(10px)" }}
              animate={inView ? { opacity: 1, filter: "blur(0px)" } : {}}
              transition={{
                duration: 0.4,
                delay: delay + (wordIndex * word.length + charIndex) * duration,
                ease: "easeOut",
              }}
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </div>
  );
}
