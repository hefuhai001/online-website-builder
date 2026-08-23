// 移动端抽屉导航（shadcn Sheet）：导航链接 + 登录态操作 + 安装按钮。
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, Zap } from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { BrutalButton } from "./BrutalButton";
import { useAuth } from "../hooks/useAuth";
import { InstallButton } from "./InstallButton";

interface MobileNavProps {
  links: { label: string; href: string }[];
}

export function MobileNav({ links }: MobileNavProps) {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (href: string) =>
    href === "/" ? location.pathname === "/" : location.pathname.startsWith(href);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <BrutalButton variant="outline" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">打开菜单</span>
        </BrutalButton>
      </SheetTrigger>
      <SheetContent side="right" className="flex w-[280px] flex-col gap-6 border-l-2 border-ink bg-paper p-6">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2 font-display text-xl font-bold text-ink">
            <span className="flex h-8 w-8 items-center justify-center bg-acid text-ink">
              <Zap size={18} strokeWidth={3} />
            </span>
            Pageburst
          </SheetTitle>
        </SheetHeader>

        <nav className="flex flex-col gap-2">
          {links.map((link) => (
            <SheetClose asChild key={link.href}>
              <Link
                to={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`border-2 px-4 py-3 font-display text-sm font-bold uppercase tracking-wide transition-all hover:border-ink hover:bg-acid hover:shadow-brutal-sm ${
                  isActive(link.href) ? "border-ink bg-ink text-paper" : "border-transparent text-ink"
                }`}
              >
                {link.label}
              </Link>
            </SheetClose>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-3 border-t-2 border-ink pt-6">
          <InstallButton size="default" className="w-full" />
          {isAuthenticated ? (
            <>
              <span className="px-1 text-sm font-semibold text-subtle">{user?.username}</span>
              <SheetClose asChild>
                <BrutalButton
                  variant="outline"
                  onClick={() => {
                    logout();
                    navigate("/login");
                  }}
                >
                  退出登录
                </BrutalButton>
              </SheetClose>
            </>
          ) : (
            <>
              <SheetClose asChild>
                <Link to="/login">
                  <BrutalButton variant="outline" className="w-full">登录</BrutalButton>
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link to="/register">
                  <BrutalButton className="w-full">免费注册</BrutalButton>
                </Link>
              </SheetClose>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
