import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BlurText } from "../components/ui-bits/BlurText";
import { GlassButton } from "../components/GlassButton";
import { AnimatedGradient } from "../components/AnimatedGradient";

export function Home() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 py-20 relative overflow-hidden">
      <AnimatedGradient />

      <div className="max-w-3xl text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-800 mb-8 leading-tight">
            <BlurText text="在线编写并发布 HTML 页面" />
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          className="text-lg md:text-xl text-slate-600 mb-12 leading-relaxed max-w-2xl mx-auto"
        >
          无需部署服务器，在线编辑 HTML 代码，一键生成可访问链接。
          适合快速分享原型、演示页面或代码片段。
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
          className="flex items-center justify-center gap-4 flex-wrap"
        >
          <Link to="/register">
            <GlassButton variant="primary">立即注册</GlassButton>
          </Link>
          <Link to="/login">
            <GlassButton variant="secondary">登录</GlassButton>
          </Link>
        </motion.div>
      </div>

      {/* Floating decorative elements */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-10 w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-400/20 to-purple-400/20 backdrop-blur-xl border border-white/50 shadow-xl"
      />
      <motion.div
        animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/3 right-10 w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-400/20 to-rose-400/20 backdrop-blur-xl border border-white/50 shadow-xl"
      />
    </div>
  );
}
