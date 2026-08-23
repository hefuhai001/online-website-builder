// 受保护路由：未登录重定向到 /login（保留来源路径），认证加载中显示占位。
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] flex-1 items-center justify-center bg-paper">
        <div className="flex items-center gap-3 border-2 border-ink bg-white px-6 py-4 shadow-brutal">
          <span className="font-display font-bold">加载中...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}
