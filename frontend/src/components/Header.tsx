// 顶部固定导航栏：品牌 Logo、导航链接（随登录态变化）、安装按钮与登录/注册入口；移动端由 MobileNav 接管。
import { Link, NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { BrutalButton } from "./BrutalButton";
import { MobileNav } from "./MobileNav";
import { InstallButton } from "./InstallButton";

const publicLinks = [
  { label: "首页", href: "/" },
  { label: "模板", href: "/templates" },
];

const authLinks = [
  { label: "新建页面", href: "/editor" },
  { label: "我的页面", href: "/dashboard" },
];

export function Header() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const links = isAuthenticated ? [...publicLinks, ...authLinks] : publicLinks;

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="fixed top-0 left-0 right-0 z-50 border-b-2 border-ink bg-paper"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold text-ink">
          <span className="flex h-8 w-8 items-center justify-center border-2 border-ink bg-acid">
            <Zap size={18} strokeWidth={3} />
          </span>
          Pageburst
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              end={link.href === "/"}
              className={({ isActive }) =>
                `px-4 py-2 font-display text-sm font-bold uppercase tracking-wide transition-colors hover:bg-acid hover:underline ${
                  isActive ? "bg-ink text-paper" : "text-ink"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <InstallButton />
          {isAuthenticated ? (
            <>
              <span className="border-2 border-ink px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-ink">
                {user?.username}
              </span>
              <BrutalButton
                variant="outline"
                size="sm"
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
              >
                退出
              </BrutalButton>
            </>
          ) : (
            <>
              <Link to="/login">
                <BrutalButton variant="outline" size="sm">登录</BrutalButton>
              </Link>
              <Link to="/register">
                <BrutalButton size="sm">注册</BrutalButton>
              </Link>
            </>
          )}
        </div>

        <div className="md:hidden">
          <MobileNav links={links} />
        </div>
      </div>
    </motion.header>
  );
}
