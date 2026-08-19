import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Copy, ExternalLink, LayoutDashboard, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { PUBLIC_BASE_URL } from "../services/api";
import { BrutalButton } from "../components/BrutalButton";

export function ViewPage() {
  const { slug } = useParams<{ slug: string }>();
  const [loading, setLoading] = useState(true);

  const url = useMemo(() => (slug ? `${PUBLIC_BASE_URL}/${slug}` : ""), [slug]);

  const handleCopy = async () => {
    if (!url) return;
    try {
      await navigator.clipboard.writeText(window.location.origin + url);
      toast.success("链接已复制");
    } catch {
      toast.error("复制失败");
    }
  };

  if (!slug) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center bg-paper px-4 pt-24 text-center">
        <div className="border-2 border-ink bg-pop p-6 text-paper shadow-brutal">
          <h1 className="font-display text-3xl font-bold">无效的链接</h1>
          <p className="mt-2">缺少页面标识，请检查 URL。</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col bg-paper pt-16">
      <div className="border-b-2 border-ink bg-paper px-4 py-3 shadow-brutal-sm">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <Link to="/">
              <BrutalButton size="icon" variant="outline">
                <ArrowLeft className="h-4 w-4" />
              </BrutalButton>
            </Link>
            <div>
              <p className="font-display text-xs font-bold uppercase tracking-widest text-subtle">公开预览</p>
              <p className="font-mono text-sm font-semibold text-ink">/{slug}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <BrutalButton size="sm" variant="outline" onClick={handleCopy}>
              <Copy className="h-4 w-4" />
              复制
            </BrutalButton>
            <a href={url} target="_blank" rel="noopener noreferrer">
              <BrutalButton size="sm" variant="outline">
                <ExternalLink className="h-4 w-4" />
                新标签打开
              </BrutalButton>
            </a>
            <Link to="/dashboard">
              <BrutalButton size="sm" variant="secondary">
                <LayoutDashboard className="h-4 w-4" />
                我的页面
              </BrutalButton>
            </Link>
          </div>
        </div>
      </div>

      <div className="relative flex-1 bg-white">
        {loading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-paper">
            <div className="flex items-center gap-3 border-2 border-ink bg-white px-6 py-4 shadow-brutal">
              <Sparkles className="h-5 w-5 animate-spin" />
              <span className="font-display font-bold">页面加载中...</span>
            </div>
          </div>
        )}
        {url && (
          <iframe
            title={`public-page-${slug}`}
            src={url}
            className="h-full w-full border-0"
            onLoad={() => setLoading(false)}
          />
        )}
      </div>
    </div>
  );
}
