import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { PageTransition } from "./components/PageTransition";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { Toaster } from "@/components/ui/sonner";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { Editor } from "./pages/Editor";
import { Dashboard } from "./pages/Dashboard";
import { ViewPage } from "./pages/ViewPage";
import { Templates } from "./pages/Templates";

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
