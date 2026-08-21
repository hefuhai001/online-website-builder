// 全屏动态渐变背景层（fixed 定位、z-index -10，置于所有内容之下）。
// 注：旧版设计遗留组件，当前页面未引用。
import { motion } from "framer-motion";

export function AnimatedGradient() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <motion.div
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -80, 60, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-r from-indigo-300/30 to-purple-300/30 blur-3xl"
      />
      <motion.div
        animate={{
          x: [0, -120, 80, 0],
          y: [0, 100, -40, 0],
          scale: [1, 0.8, 1.1, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-r from-pink-300/25 to-rose-300/25 blur-3xl"
      />
      <motion.div
        animate={{
          x: [0, 60, -100, 0],
          y: [0, -60, 80, 0],
          scale: [1, 1.1, 0.85, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        className="absolute bottom-1/4 left-1/3 w-[550px] h-[550px] rounded-full bg-gradient-to-r from-blue-300/25 to-cyan-300/25 blur-3xl"
      />
    </div>
  );
}
