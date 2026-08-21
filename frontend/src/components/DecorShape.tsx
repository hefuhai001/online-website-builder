// 可旋转的几何装饰元素（星形 / 箭头 / 圆形 / 方形），用于页面背景点缀，可关闭动画。
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useState } from "react";

interface DecorShapeProps {
  type?: "star" | "arrow" | "blob" | "square";
  className?: string;
  color?: string;
  size?: number;
  animate?: boolean;
  duration?: number;
}

export function DecorShape({
  type = "star",
  className,
  color = "#FFE600",
  size = 64,
  animate = true,
  duration = 24,
}: DecorShapeProps) {
  const [rotationDuration] = useState(() => duration);

  const renderShape = () => {
    switch (type) {
      case "star":
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M32 2L39 25H62L43 39L50 62L32 48L14 62L21 39L2 25H25L32 2Z"
              fill={color}
              stroke="#111111"
              strokeWidth="3"
            />
          </svg>
        );
      case "arrow":
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4 32H52M52 32L34 14M52 32L34 50"
              stroke={color}
              strokeWidth="6"
              strokeLinecap="square"
            />
            <path
              d="M52 14V50"
              stroke={color}
              strokeWidth="6"
              strokeLinecap="square"
            />
          </svg>
        );
      case "blob":
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="32" cy="32" r="28" fill={color} stroke="#111111" strokeWidth="3" />
          </svg>
        );
      case "square":
      default:
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="4" y="4" width="56" height="56" fill={color} stroke="#111111" strokeWidth="3" />
          </svg>
        );
    }
  };

  if (!animate) {
    return <div className={cn("pointer-events-none", className)}>{renderShape()}</div>;
  }

  return (
    <motion.div
      className={cn("pointer-events-none", className)}
      animate={{ rotate: [0, 360] }}
      transition={{ duration: rotationDuration, repeat: Infinity, ease: "linear" }}
    >
      {renderShape()}
    </motion.div>
  );
}
