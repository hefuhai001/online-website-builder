import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Save, Eye, EyeOff, ArrowLeft, Copy, ExternalLink, LayoutDashboard, Sparkles, Code2, Monitor } from "lucide-react";
import { HtmlEditor } from "../components/HtmlEditor";
import { createPage, getPage, getPublicUrl, updatePage } from "../services/page.service";
import { templates } from "../data/templates";
import { BrutalButton } from "../components/BrutalButton";
import { BrutalInput } from "../components/BrutalInput";

const DEFAULT_HTML = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>我的页面</title>
  <style>
    body {
      font-family: system-ui, -apple-system, sans-serif;
      max-width: 800px;
      margin: 0 auto;
      padding: 48px 24px;
      line-height: 1.6;
      color: #111;
      background: #FAFAFA;
    }
    h1 { font-size: 40px; letter-spacing: -1px; margin-bottom: 16px; }
    p { font-size: 18px; color: #444; }
    .cta { display: inline-block; margin-top: 24px; padding: 14px 28px; background: #111; color: #FAFAFA; text-decoration: none; font-weight: bold; border: 3px solid #111; box-shadow: 4px 4px 0 #FF2D6E; }
  </style>
</head>
<body>
  <h1>Hello, Pageburst!</h1>
  <p>在这里编写你的 HTML 代码，然后点击发布。</p>
  <a href="#" class="cta">开始创作</a>
</body>
</html>`;

function usePreviewUrl(html: string) {
  const [previewHtml, setPreviewHtml] = useState(html);

  useEffect(() => {
    const timer = setTimeout(() => setPreviewHtml(html), 300);
    return () => clearTimeout(timer);
  }, [html]);

  const previewUrl = useMemo(() => {
    return URL.createObjectURL(new Blob([previewHtml], { type: "text/html" }));
  }, [previewHtml]);

  useEffect(() => {
    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  return previewUrl;
}

export function Editor() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const pageIdParam = searchParams.get("id");
  const templateId = searchParams.get("template");

  const [pageId, setPageId] = useState<number | null>(pageIdParam ? Number(pageIdParam) : null);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [htmlContent, setHtmlContent] = useState(DEFAULT_HTML);
  const [isPublic, setIsPublic] = useState(true);
  const [publishedUrl, setPublishedUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(!!pageIdParam);
  const [split, setSplit] = useState(50);
  const [mobileTab, setMobileTab] = useState<"code" | "preview">("code");
  const workspaceRef = useRef<HTMLDivElement>(null);
  const previewUrl = usePreviewUrl(htmlContent);

  useEffect(() => {
    if (pageIdParam) {
      const id = Number(pageIdParam);
      setIsLoading(true);
      getPage(id)
        .then((page) => {
          setPageId(page.id);
          setTitle(page.title ?? "");
          setSlug(page.slug);
          setHtmlContent(page.html_content);
          setIsPublic(page.is_public);
        })
        .catch(() => {
          toast.error("加载页面失败");
          navigate("/dashboard");
        })
        .finally(() => setIsLoading(false));
    } else if (templateId) {
      const template = templates.find((t) => t.id === templateId);
      if (template) {
        setHtmlContent(template.html);
        setTitle(template.title);
      }
    }
  }, [pageIdParam, templateId, navigate]);

  const handlePublish = async () => {
    if (!htmlContent.trim()) {
      toast.error("HTML 内容不能为空");
      return;
    }
    setIsSubmitting(true);
    try {
      const page = await createPage({
        title: title || undefined,
        slug: slug || undefined,
        html_content: htmlContent,
      });
      setPageId(page.id);
      setSlug(page.slug);
      setPublishedUrl(getPublicUrl(page.slug));
      setSearchParams({ id: String(page.id) });
      toast.success("发布成功", { description: `链接：${getPublicUrl(page.slug)}` });
    } catch (err) {
      const message =
        (err as { response?: { data?: { error?: { message?: string } } } })?.response?.data?.error
          ?.message || "发布失败，请重试";
      toast.error("发布失败", { description: message });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSave = async () => {
    if (!pageId) return;
    if (!htmlContent.trim()) {
      toast.error("HTML 内容不能为空");
      return;
    }
    setIsSubmitting(true);
    try {
      await updatePage(pageId, {
        title: title || undefined,
        slug: slug || undefined,
        html_content: htmlContent,
        is_public: isPublic,
      });
      toast.success("保存成功");
    } catch (err) {
      const message =
        (err as { response?: { data?: { error?: { message?: string } } } })?.response?.data?.error
          ?.message || "保存失败，请重试";
      toast.error("保存失败", { description: message });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyUrl = async () => {
    const url = publishedUrl || (slug ? getPublicUrl(slug) : "");
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      toast.success("链接已复制");
    } catch {
      toast.error("复制失败", { description: url });
    }
  };

  const MIN_SPLIT = 20;
  const MAX_SPLIT = 80;
  const dragRef = useRef<{ startX: number; startSplit: number } | null>(null);

  const handleDividerPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const container = workspaceRef.current;
    if (!container) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { startX: e.clientX, startSplit: split };
  };

  const handleDividerPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const container = workspaceRef.current;
    if (!drag || !container) return;
    const rect = container.getBoundingClientRect();
    const deltaPercent = ((e.clientX - drag.startX) / rect.width) * 100;
    setSplit(Math.min(MAX_SPLIT, Math.max(MIN_SPLIT, drag.startSplit + deltaPercent)));
  };

  const handleDividerPointerUp = () => {
    dragRef.current = null;
  };

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center bg-paper pt-24">
        <div className="flex items-center gap-3 border-2 border-ink bg-white px-6 py-4 shadow-brutal">
          <Sparkles className="h-5 w-5 animate-spin" />
          <span className="font-display font-bold">加载中...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col gap-4 bg-paper px-4 pt-28 pb-4 md:px-6">
      {/* Toolbar */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="border-2 border-ink bg-paper p-4 shadow-brutal md:p-5"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-end">
          <Link to="/" className="hidden items-center gap-2 font-display text-lg font-bold text-ink md:flex">
            <span className="flex h-7 w-7 items-center justify-center bg-acid text-ink">
              <ArrowLeft className="h-4 w-4" />
            </span>
            Pageburst
          </Link>

          <div className="flex-1">
            <BrutalInput
              label="页面标题"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="例如：我的个人主页"
              className="py-2"
            />
          </div>

          <div className="md:w-64">
            <BrutalInput
              label="链接后缀"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder={pageId ? slug : "留空则自动生成"}
              className="py-2"
            />
          </div>

          <button
            onClick={() => setIsPublic((v) => !v)}
            className={`flex items-center gap-2 border-2 border-ink px-4 py-3 font-display text-sm font-bold uppercase tracking-wide transition-all ${
              isPublic ? "bg-acid text-ink" : "bg-ink text-paper"
            }`}
          >
            {isPublic ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            {isPublic ? "公开" : "私有"}
          </button>

          <div className="flex items-center gap-2">
            {pageId && (
              <BrutalButton variant="outline" onClick={handleSave} disabled={isSubmitting}>
                <Save className="h-4 w-4" />
                保存
              </BrutalButton>
            )}
            <BrutalButton variant="secondary" onClick={handlePublish} disabled={isSubmitting}>
              <Sparkles className="h-4 w-4" />
              {pageId ? "重新发布" : "一键发布"}
            </BrutalButton>
          </div>
        </div>

        {publishedUrl && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-4 border-2 border-ink bg-acid p-4"
          >
            <p className="font-display text-sm font-bold uppercase tracking-wide text-ink">发布成功</p>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={publishedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="break-all font-mono text-sm font-semibold text-ink underline-offset-4 hover:underline"
              >
                {publishedUrl}
              </a>
              <div className="flex flex-wrap gap-2">
                <BrutalButton size="sm" variant="outline" onClick={handleCopyUrl}>
                  <Copy className="h-4 w-4" />
                  复制
                </BrutalButton>
                <a href={publishedUrl} target="_blank" rel="noopener noreferrer">
                  <BrutalButton size="sm" variant="outline">
                    <ExternalLink className="h-4 w-4" />
                    打开
                  </BrutalButton>
                </a>
                <Link to="/dashboard">
                  <BrutalButton size="sm" variant="outline">
                    <LayoutDashboard className="h-4 w-4" />
                    管理
                  </BrutalButton>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Mobile tabs */}
      <div className="flex border-2 border-ink bg-paper md:hidden">
        <button
          onClick={() => setMobileTab("code")}
          className={`flex flex-1 items-center justify-center gap-2 py-3 font-display text-sm font-bold uppercase tracking-wide ${
            mobileTab === "code" ? "bg-ink text-paper" : "bg-paper text-ink"
          }`}
        >
          <Code2 className="h-4 w-4" /> 代码
        </button>
        <button
          onClick={() => setMobileTab("preview")}
          className={`flex flex-1 items-center justify-center gap-2 py-3 font-display text-sm font-bold uppercase tracking-wide ${
            mobileTab === "preview" ? "bg-ink text-paper" : "bg-paper text-ink"
          }`}
        >
          <Monitor className="h-4 w-4" /> 预览
        </button>
      </div>

      {/* Workspace */}
      <div
        ref={workspaceRef}
        className="flex min-h-0 flex-1 flex-col gap-3 pb-2 max-lg:h-[55dvh] max-lg:basis-auto lg:flex-row lg:gap-0"
      >
        {/* Desktop code pane */}
        <div
          style={{ width: `calc(${split}% - 10px)` }}
          className="hidden min-h-0 flex-col overflow-hidden border-2 border-ink bg-white shadow-brutal lg:flex"
        >
          <div className="flex items-center gap-2 border-b-2 border-ink bg-ink px-4 py-2 text-xs font-bold uppercase tracking-wide text-paper">
            <Code2 className="h-4 w-4" /> HTML 代码
          </div>
          <div className="min-h-0 flex-1 p-2">
            <HtmlEditor value={htmlContent} onChange={setHtmlContent} />
          </div>
        </div>

        {/* Mobile code pane */}
        {mobileTab === "code" && (
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden border-2 border-ink bg-white shadow-brutal lg:hidden">
            <div className="flex items-center gap-2 border-b-2 border-ink bg-ink px-4 py-2 text-xs font-bold uppercase tracking-wide text-paper">
              <Code2 className="h-4 w-4" /> HTML 代码
            </div>
            <div className="min-h-0 flex-1 p-2">
              <HtmlEditor value={htmlContent} onChange={setHtmlContent} />
            </div>
          </div>
        )}

        {/* Draggable divider */}
        <div
          onPointerDown={handleDividerPointerDown}
          onPointerMove={handleDividerPointerMove}
          onPointerUp={handleDividerPointerUp}
          onPointerCancel={handleDividerPointerUp}
          className="hidden cursor-col-resize touch-none select-none flex-col items-center justify-center lg:flex"
          style={{ width: 20 }}
        >
          <div className="h-16 w-1 bg-ink/30 transition-colors hover:bg-electric" />
          <div className="my-1 h-3 w-3 border-2 border-ink bg-acid" />
          <div className="h-16 w-1 bg-ink/30 transition-colors hover:bg-electric" />
        </div>

        {/* Desktop preview pane */}
        <div
          style={{ width: `calc(${100 - split}% - 10px)` }}
          className="hidden min-h-0 flex-col overflow-hidden border-2 border-ink bg-white shadow-brutal lg:flex"
        >
          <div className="flex items-center gap-2 border-b-2 border-ink bg-acid px-4 py-2 text-xs font-bold uppercase tracking-wide text-ink">
            <Monitor className="h-4 w-4" /> 实时预览
          </div>
          <div className="min-h-0 flex-1 bg-white">
            <iframe title="preview" src={previewUrl} className="h-full w-full border-0" sandbox="allow-scripts" />
          </div>
        </div>

        {/* Mobile preview pane */}
        {mobileTab === "preview" && (
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden border-2 border-ink bg-white shadow-brutal lg:hidden">
            <div className="flex items-center gap-2 border-b-2 border-ink bg-acid px-4 py-2 text-xs font-bold uppercase tracking-wide text-ink">
              <Monitor className="h-4 w-4" /> 实时预览
            </div>
            <div className="min-h-0 flex-1 bg-white">
              <iframe title="preview" src={previewUrl} className="h-full w-full border-0" sandbox="allow-scripts" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
