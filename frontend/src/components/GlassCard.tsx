// 玻璃拟态卡片（旧版设计遗留，当前未引用；新设计统一使用 BrutalCard）。
import { motion } from "framer-motion";
import { type ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className = "", hover = true }: GlassCardProps) {
  return (
    <motion.div
      initial={false}
      whileHover={
        hover
          ? {
              y: -4,
              boxShadow: "0 25px 50px -12px rgba(99, 102, 241, 0.15)",
            }
          : {}
      }
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`bg-white/60 backdrop-blur-2xl border border-white/50 rounded-3xl shadow-xl shadow-black/5 ${className}`}
    >
      {children}
    </motion.div>
  );
}
