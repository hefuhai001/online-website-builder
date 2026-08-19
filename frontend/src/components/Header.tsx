import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../hooks/useAuth";
import { GlassButton } from "./GlassButton";

export function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="fixed top-0 left-0 right-0 z-50 glass-strong border-b border-white/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link
          to="/"
          className="text-xl font-bold text-gradient hover:opacity-80 transition-opacity"
        >
          HTML 发布平台
        </Link>

        <nav className="flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <Link
                to="/editor"
                className="px-4 py-2 rounded-xl text-slate-700 hover:text-indigo-600 hover:bg-white/40 transition-all"
              >
                新建页面
              </Link>
              <Link
                to="/dashboard"
                className="px-4 py-2 rounded-xl text-slate-700 hover:text-indigo-600 hover:bg-white/40 transition-all"
              >
                我的页面
              </Link>
              <span className="text-sm text-slate-500 px-3 py-1 bg-white/40 rounded-full">
                {user?.username}
              </span>
              <GlassButton onClick={handleLogout} variant="secondary">
                退出
              </GlassButton>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 rounded-xl text-slate-700 hover:text-indigo-600 hover:bg-white/40 transition-all"
              >
                登录
              </Link>
              <GlassButton
                onClick={() => navigate("/register")}
                variant="primary"
              >
                注册
              </GlassButton>
            </>
          )}
        </nav>
      </div>
    </motion.header>
  );
}
