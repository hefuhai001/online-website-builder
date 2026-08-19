import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { deletePage, listPages, getPublicUrl } from "../services/page.service";
import { GlassCard } from "../components/GlassCard";
import { GlassButton } from "../components/GlassButton";
import type { PageListItem } from "../types/index";

export function Dashboard() {
  const [pages, setPages] = useState<PageListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPages = async () => {
    try {
      setLoading(true);
      const data = await listPages();
      setPages(data);
    } catch {
      setError("获取页面列表失败");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPages();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("确定要删除这个页面吗？")) return;
    try {
      await deletePage(id);
      setPages((prev) => prev.filter((p) => p.id !== id));
    } catch {
      alert("删除失败");
    }
  };

  const handleCopy = async (slug: string) => {
    const url = getPublicUrl(slug);
    try {
      await navigator.clipboard.writeText(url);
      alert("链接已复制");
    } catch {
      alert(url);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="glass px-6 py-3 rounded-2xl text-[var(--color-text-muted)] animate-pulse">
          加载中...
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <motion.h1
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-3xl font-bold text-[var(--color-text)]"
        >
          我的页面
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Link to="/editor">
            <GlassButton variant="primary">新建页面</GlassButton>
          </Link>
        </motion.div>
      </div>

      {error && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-600 text-sm"
        >
          {error}
        </motion.div>
      )}

      {pages.length === 0 ? (
        <GlassCard className="p-12 text-center">
          <p className="text-[var(--color-text-muted)] mb-4">还没有发布任何页面</p>
          <Link
            to="/editor"
            className="text-[var(--color-primary)] font-medium hover:underline"
          >
            去创建第一个页面
          </Link>
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {pages.map((page, index) => (
            <motion.div
              key={page.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
            >
              <GlassCard className="p-5 h-full flex flex-col">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h2 className="text-lg font-semibold text-[var(--color-text)] line-clamp-1">
                    {page.title || "未命名页面"}
                  </h2>
                  {page.is_public === 0 && (
                    <span className="shrink-0 px-2 py-0.5 rounded-full text-xs font-medium bg-slate-200/60 text-slate-600">
                      私有
                    </span>
                  )}
                </div>

                <div className="space-y-2 text-sm text-[var(--color-text-muted)] mb-5">
                  <div className="flex items-center justify-between">
                    <span>链接后缀</span>
                    <span className="font-mono text-[var(--color-text)]">/{page.slug}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>浏览量</span>
                    <span className="text-[var(--color-text)]">{page.view_count}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>更新时间</span>
                    <span className="text-[var(--color-text)]">
                      {new Date(page.updated_at).toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-2">
                  <GlassButton
                    variant="secondary"
                    onClick={() => handleCopy(page.slug)}
                    className="text-xs px-3 py-1.5"
                  >
                    复制链接
                  </GlassButton>
                  <a
                    href={getPublicUrl(page.slug)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GlassButton variant="secondary" className="text-xs px-3 py-1.5">
                      查看
                    </GlassButton>
                  </a>
                  <GlassButton
                    variant="danger"
                    onClick={() => handleDelete(page.id)}
                    className="text-xs px-3 py-1.5 ml-auto"
                  >
                    删除
                  </GlassButton>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
