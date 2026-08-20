import { lazy } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { PageTransition } from "./components/PageTransition";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { Toaster } from "@/components/ui/sonner";
import { Home } from "./pages/Home";

// 首屏之外的页面懒加载分包，Editor（含 CodeMirror）只在进入编辑页时加载
const Login = lazy(() => import("./pages/Login").then((m) => ({ default: m.Login })));
const Register = lazy(() => import("./pages/Register").then((m) => ({ default: m.Register })));
const Editor = lazy(() => import("./pages/Editor").then((m) => ({ default: m.Editor })));
const Dashboard = lazy(() => import("./pages/Dashboard").then((m) => ({ default: m.Dashboard })));
const ViewPage = lazy(() => import("./pages/ViewPage").then((m) => ({ default: m.ViewPage })));
const Templates = lazy(() => import("./pages/Templates").then((m) => ({ default: m.Templates })));

export default function App() {
  const location = useLocation();
  const isAppPage = location.pathname === "/editor" || location.pathname === "/dashboard";

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Header />
      <main className="flex flex-1 flex-col pt-16">
        <Routes location={location}>
          <Route element={<PageTransition />}>
            <Route path="/" element={<Home />} />
            <Route path="/templates" element={<Templates />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/editor"
              element={
                <ProtectedRoute>
                  <Editor />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route path="/view/:slug" element={<ViewPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </main>
      {!isAppPage && <Footer />}
      <Toaster position="bottom-center" richColors />
    </div>
  );
}
