// 玻璃拟态按钮（旧版设计遗留，当前未引用；新设计统一使用 BrutalButton）。
import { motion } from "framer-motion";
import { type ReactNode } from "react";

interface GlassButtonProps {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  variant?: "primary" | "secondary" | "danger";
  className?: string;
}

export function GlassButton({
  children,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
  className = "",
}: GlassButtonProps) {
  const baseStyles =
    "relative overflow-hidden px-6 py-3 rounded-2xl font-medium transition-all duration-200 backdrop-blur-xl border";
  const variantStyles =
    variant === "primary"
      ? "bg-white/70 border-white/40 text-slate-800 hover:bg-white/80 shadow-lg shadow-indigo-500/10"
      : variant === "danger"
      ? "bg-rose-500/80 border-rose-400/40 text-white hover:bg-rose-500/90 shadow-lg shadow-rose-500/20"
      : "bg-white/30 border-white/20 text-slate-800 hover:bg-white/40";

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className={`${baseStyles} ${variantStyles} ${className} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      }`}
    >
      <span className="absolute inset-0 -translate-x-full hover:animate-shimmer bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
