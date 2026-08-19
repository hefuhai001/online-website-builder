import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, type PanInfo } from "framer-motion";
import { HtmlEditor } from "../components/HtmlEditor";
import { createPage, getPublicUrl } from "../services/page.service";
import { GlassButton } from "../components/GlassButton";

const DEFAULT_HTML = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>我的页面</title>
  <style>
    body {
      font-family: system-ui, sans-serif;
      max-width: 800px;
      margin: 0 auto;
      padding: 40px 20px;
      line-height: 1.6;
    }
    h1 { color: #4f46e5; }
  </style>
</head>
<body>
  <h1>Hello, World!</h1>
  <p>在这里编写你的 HTML 代码，然后点击发布。</p>
</body>
</html>`;

export function Editor() {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [htmlContent, setHtmlContent] = useState(DEFAULT_HTML);
  const [publishedUrl, setPublishedUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [split, setSplit] = useState(50);
  const navigate = useNavigate();
  const workspaceRef = useRef<HTMLDivElement>(null);

  const handlePublish = async () => {
    if (!htmlContent.trim()) {
      setError("HTML 内容不能为空");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      const page = await createPage({
        title: title || undefined,
        slug: slug || undefined,
        html_content: htmlContent,
      });
      setPublishedUrl(getPublicUrl(page.slug));
    } catch (err) {
      const axiosErr = err as {
        message?: string;
        response?: { status?: number; data?: { error?: { message?: string } } };
      };
      const message =
        axiosErr.response?.data?.error?.message ||
        axiosErr.message ||
        "发布失败，请重试";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyUrl = async () => {
    if (!publishedUrl) return;
    try {
      await navigator.clipboard.writeText(publishedUrl);
      alert("链接已复制到剪贴板");
    } catch {
      alert(publishedUrl);
    }
  };

  const handleView = () => {
    if (publishedUrl) {
      window.open(publishedUrl, "_blank");
    }
  };

  const handleGoDashboard = () => {
    navigate("/dashboard");
  };

  const handleDrag = (_: unknown, info: PanInfo) => {
    const container = workspaceRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const percentage = ((info.point.x - rect.left) / rect.width) * 100;
    setSplit(Math.min(80, Math.max(20, percentage)));
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 px-4 md:px-6 py-4 gap-4">
      {/* Glass toolbar */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="glass-strong rounded-3xl px-5 py-4 shadow-soft"
      >
        <div className="flex flex-col md:flex-row md:items-end gap-4">
          <div className="flex-1 min-w-0">
            <label className="block text-xs font-semibold text-[var(--color-text)] uppercase tracking-wide mb-1.5">
              页面标题
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="例如：我的个人主页"
              className="glass-input w-full"
            />
          </div>
          <div className="flex-1 min-w-0">
            <label className="block text-xs font-semibold text-[var(--color-text)] uppercase tracking-wide mb-1.5">
              链接后缀（可选）
            </label>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="例如 my-page，留空则自动生成"
              className="glass-input w-full"
            />
          </div>
          <GlassButton
            onClick={handlePublish}
            disabled={isSubmitting}
            variant="primary"
            className="whitespace-nowrap"
          >
            {isSubmitting ? "发布中..." : "一键发布"}
          </GlassButton>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-4 p-3 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-600 text-sm"
          >
            {error}
          </motion.div>
        )}

        {publishedUrl && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-4 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20"
          >
            <p className="text-sm text-emerald-700 font-medium mb-2">发布成功！公开链接：</p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <a
                href={publishedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-primary)] hover:underline break-all text-sm font-medium"
              >
                {publishedUrl}
              </a>
              <div className="flex items-center gap-2 sm:ml-auto">
                <GlassButton variant="secondary" onClick={handleCopyUrl} className="text-xs px-3 py-1.5">
                  复制
                </GlassButton>
                <GlassButton variant="secondary" onClick={handleView} className="text-xs px-3 py-1.5">
                  打开
                </GlassButton>
                <GlassButton variant="secondary" onClick={handleGoDashboard} className="text-xs px-3 py-1.5">
                  我的页面
                </GlassButton>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Workspace */}
      <div
        ref={workspaceRef}
        className="flex-1 flex flex-col lg:flex-row min-h-0 gap-3 pb-2"
      >
        {/* Code editor pane */}
        <motion.div
          style={{ width: `calc(${split}% - 10px)` }}
          className="hidden lg:flex flex-col min-h-0 rounded-3xl overflow-hidden glass-strong shadow-soft"
        >
          <div className="px-4 py-2 border-b border-white/50 bg-white/30 text-xs font-semibold text-[var(--color-text-muted)] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-400" />
            HTML 代码
          </div>
          <div className="flex-1 min-h-0 p-3 bg-white/40">
            <HtmlEditor value={htmlContent} onChange={setHtmlContent} />
          </div>
        </motion.div>

        {/* Mobile code editor */}
        <div className="lg:hidden flex-1 min-h-0 rounded-3xl overflow-hidden glass-strong shadow-soft flex flex-col">
          <div className="px-4 py-2 border-b border-white/50 bg-white/30 text-xs font-semibold text-[var(--color-text-muted)] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-400" />
            HTML 代码
          </div>
          <div className="flex-1 min-h-0 p-3 bg-white/40">
            <HtmlEditor value={htmlContent} onChange={setHtmlContent} />
          </div>
        </div>

        {/* Draggable divider */}
        <motion.div
          drag="x"
          dragMomentum={false}
          dragElastic={0}
          onDrag={handleDrag}
          className="hidden lg:flex flex-col items-center justify-center w-5 cursor-col-resize group"
        >
          <div className="h-16 w-1 rounded-full bg-slate-300 group-hover:bg-indigo-400 transition-colors" />
          <div className="w-3 h-3 rounded-full bg-white shadow-soft border border-slate-200 my-1" />
          <div className="h-16 w-1 rounded-full bg-slate-300 group-hover:bg-indigo-400 transition-colors" />
        </motion.div>

        {/* Preview pane */}
        <motion.div
          style={{ width: `calc(${100 - split}% - 10px)` }}
          className="hidden lg:flex flex-col min-h-0 rounded-3xl overflow-hidden glass-strong shadow-soft"
        >
          <div className="px-4 py-2 border-b border-white/50 bg-white/30 text-xs font-semibold text-[var(--color-text-muted)] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            实时预览
          </div>
          <div className="flex-1 min-h-0 bg-white">
            <iframe
              title="preview"
              srcDoc={htmlContent}
              className="w-full h-full border-0"
              sandbox="allow-scripts"
            />
          </div>
        </motion.div>

        {/* Mobile preview */}
        <div className="lg:hidden flex-1 min-h-0 rounded-3xl overflow-hidden glass-strong shadow-soft flex flex-col">
          <div className="px-4 py-2 border-b border-white/50 bg-white/30 text-xs font-semibold text-[var(--color-text-muted)] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            实时预览
          </div>
          <div className="flex-1 min-h-0 bg-white">
            <iframe
              title="preview"
              srcDoc={htmlContent}
              className="w-full h-full border-0"
              sandbox="allow-scripts"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
