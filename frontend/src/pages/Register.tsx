import { useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { register as registerUser } from "../services/auth.service";
import { useAuth } from "../hooks/useAuth";
import { BrutalCard } from "../components/BrutalCard";
import { BrutalButton } from "../components/BrutalButton";
import { BrutalInput } from "../components/BrutalInput";
import { DecorShape } from "../components/DecorShape";
import { DotGrid } from "../components/DotGrid";

function passwordStrength(password: string): number {
  let score = 0;
  if (password.length >= 6) score += 1;
  if (password.length >= 10) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  return score;
}

export function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const redirect = searchParams.get("redirect") || "/editor";
  const strength = useMemo(() => passwordStrength(password), [password]);

  const strengthLabel = ["太短", "弱", "一般", "不错", "强", "非常强"];
  const strengthColor = ["bg-pop", "bg-pop", "bg-yellow-500", "bg-electric", "bg-electric", "bg-green-600"];

  const validate = () => {
    const next: Record<string, string> = {};
    if (!username.trim()) next.username = "请输入用户名";
    else if (username.trim().length < 3) next.username = "用户名至少 3 位";
    if (!password) next.password = "请输入密码";
    else if (password.length < 6) next.password = "密码至少 6 位";
    if (password !== confirmPassword) next.confirmPassword = "两次输入的密码不一致";
    if (!agreed) next.agreed = "请同意服务条款";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);

    try {
      const result = await registerUser(username.trim(), password);
      login(result.user, result.token);
      toast.success("注册成功", { description: `欢迎加入 Pageburst，${result.user.username}` });
      navigate(redirect);
    } catch (err) {
      const message =
        (err as { response?: { data?: { error?: { message?: string } } } })?.response?.data?.error
          ?.message || "注册失败，请重试";
      toast.error("注册失败", { description: message });
      setErrors({ form: message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-paper px-4 py-12">
      <DotGrid className="opacity-[0.04]" size={24} />
      <DecorShape type="blob" size={64} color="#1E40FF" className="absolute right-[8%] top-[18%] hidden lg:block" />
      <DecorShape type="square" size={56} color="#FFE600" className="absolute bottom-[18%] left-[8%] hidden lg:block" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10 w-full max-w-4xl"
      >
        <div className="grid overflow-hidden border-2 border-ink bg-paper shadow-brutal lg:grid-cols-2">
          <div className="relative hidden items-center justify-center bg-pop p-10 text-paper lg:flex">
            <DotGrid className="opacity-[0.08]" size={20} color="#FFFFFF" />
            <div className="relative z-10 text-center">
              <DecorShape type="arrow" size={96} color="#FFE600" className="mx-auto" />
              <h2 className="mt-8 font-display text-3xl font-bold leading-tight">
                开始创作
                <br />
                你的网页
              </h2>
              <p className="mt-4 text-paper/80">几分钟内发布，分享给全世界。</p>
            </div>
          </div>

          <BrutalCard variant="static" className="rounded-none border-0 p-8 shadow-none md:p-12">
            <div className="mb-8 text-center lg:text-left">
              <h1 className="font-display text-3xl font-bold text-ink md:text-4xl">创建账号</h1>
              <p className="mt-2 text-subtle">注册后即可发布你的 HTML 页面</p>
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

              <div>
                <BrutalInput
                  label="密码"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="至少 6 位字符"
                  error={errors.password}
                  autoComplete="new-password"
                />
                {password.length > 0 && (
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex h-2 flex-1 border border-ink bg-white">
                      <div
                        className={`h-full transition-all ${strengthColor[strength]}`}
                        style={{ width: `${((strength + 1) / 6) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs font-bold text-subtle">{strengthLabel[strength]}</span>
                  </div>
                )}
              </div>

              <BrutalInput
                label="确认密码"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="再次输入密码"
                error={errors.confirmPassword}
                autoComplete="new-password"
              />

              <label className="flex items-start gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-1 h-4 w-4 border-2 border-ink accent-ink"
                />
                <span className={errors.agreed ? "text-pop" : "text-subtle"}>
                  我已阅读并同意{" "}
                  <Link to="#" className="font-semibold text-ink underline-offset-4 hover:underline">
                    服务条款
                  </Link>{" "}
                  和{" "}
                  <Link to="#" className="font-semibold text-ink underline-offset-4 hover:underline">
                    隐私政策
                  </Link>
                </span>
              </label>
              {errors.agreed && <p className="text-xs font-semibold text-pop">{errors.agreed}</p>}

              <BrutalButton type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "注册中..." : "注册"}
              </BrutalButton>
            </form>

            <p className="mt-6 text-center text-sm text-subtle">
              已有账号？{" "}
              <Link to="/login" className="font-semibold text-ink underline-offset-4 hover:underline">
                直接登录
              </Link>
            </p>
          </BrutalCard>
        </div>
      </motion.div>
    </div>
  );
}
