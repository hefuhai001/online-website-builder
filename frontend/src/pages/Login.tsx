import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { login } from "../services/auth.service";
import { useAuth } from "../hooks/useAuth";
import { BrutalCard } from "../components/BrutalCard";
import { BrutalButton } from "../components/BrutalButton";
import { BrutalInput } from "../components/BrutalInput";
import { DecorShape } from "../components/DecorShape";
import { DotGrid } from "../components/DotGrid";

export function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login: doLogin } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const redirect = searchParams.get("redirect") || "/editor";

  const validate = () => {
    const next: Record<string, string> = {};
    if (!username.trim()) next.username = "请输入用户名";
    else if (username.trim().length < 3) next.username = "用户名至少 3 位";
    if (!password) next.password = "请输入密码";
    else if (password.length < 6) next.password = "密码至少 6 位";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);

    try {
      const result = await login(username.trim(), password);
      doLogin(result.user, result.token);
      toast.success("登录成功", { description: `欢迎回来，${result.user.username}` });
      navigate(redirect);
    } catch (err) {
      const message =
        (err as { response?: { data?: { error?: { message?: string } } } })?.response?.data?.error
          ?.message || "登录失败，请检查用户名和密码";
      toast.error("登录失败", { description: message });
      setErrors({ form: message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-paper px-4 py-12">
      <DotGrid className="opacity-[0.04]" size={24} />
      <DecorShape type="blob" size={64} color="#FFE600" className="absolute left-[8%] top-[20%] hidden lg:block" />
      <DecorShape type="star" size={72} color="#FF2D6E" className="absolute bottom-[16%] right-[8%] hidden lg:block" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10 w-full max-w-4xl"
      >
        <div className="grid overflow-hidden border-2 border-ink bg-paper shadow-brutal lg:grid-cols-2">
          <div className="relative hidden items-center justify-center bg-acid p-10 lg:flex">
            <DotGrid className="opacity-[0.08]" size={20} />
            <div className="relative z-10 text-center">
              <DecorShape type="star" size={96} color="#111111" className="mx-auto" />
              <h2 className="mt-8 font-display text-3xl font-bold leading-tight text-ink">
                欢迎回到
                <br />
                Pageburst
              </h2>
              <p className="mt-4 text-ink/70">你的网页，正在被世界看见。</p>
            </div>
          </div>

          <BrutalCard variant="static" className="rounded-none border-0 p-8 shadow-none md:p-12">
            <div className="mb-8 text-center lg:text-left">
              <h1 className="font-display text-3xl font-bold text-ink md:text-4xl">登录</h1>
              <p className="mt-2 text-subtle">登录后继续编辑和发布页面</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {errors.form && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="border-2 border-pop bg-pop/10 p-3 text-sm font-semibold text-pop"
                >
                  {errors.form}
                </motion.div>
              )}

              <BrutalInput
                label="用户名"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="请输入用户名"
                error={errors.username}
                autoComplete="username"
              />

              <BrutalInput
                label="密码"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="请输入密码"
                error={errors.password}
                autoComplete="current-password"
              />

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm text-subtle">
                  <input type="checkbox" className="h-4 w-4 border-2 border-ink accent-ink" />
                  记住我
                </label>
                <Link to="#" className="text-sm font-semibold text-ink underline-offset-4 hover:underline">
                  忘记密码？
                </Link>
              </div>

              <BrutalButton type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "登录中..." : "登录"}
              </BrutalButton>
            </form>

            <p className="mt-6 text-center text-sm text-subtle">
              还没有账号？{" "}
              <Link to="/register" className="font-semibold text-ink underline-offset-4 hover:underline">
                立即注册
              </Link>
            </p>
          </BrutalCard>
        </div>
      </motion.div>
    </div>
  );
}
