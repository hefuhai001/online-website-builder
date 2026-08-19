import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Search, Plus, ExternalLink, Copy, Pencil, Trash2, EyeOff, Eye } from "lucide-react";
import { deletePage, listPages, getPublicUrl, updatePage } from "../services/page.service";
import { BrutalCard } from "../components/BrutalCard";
import { BrutalButton } from "../components/BrutalButton";
import { SectionHeading } from "../components/SectionHeading";
import { DotGrid } from "../components/DotGrid";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { PageListItem } from "../types/index";

type SortKey = "updated" | "created" | "views";

export function Dashboard() {
  const [pages, setPages] = useState<PageListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("updated");
  const [deleteTarget, setDeleteTarget] = useState<PageListItem | null>(null);
  const navigate = useNavigate();

  const fetchPages = async () => {
    try {
      setLoading(true);
      setError("");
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

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let next = q
      ? pages.filter(
          (p) =>
            (p.title ?? "").toLowerCase().includes(q) ||
            p.slug.toLowerCase().includes(q)
        )
      : [...pages];

    next.sort((a, b) => {
      if (sort === "views") return b.view_count - a.view_count;
      if (sort === "created") return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
    });
    return next;
  }, [pages, query, sort]);

  const stats = useMemo(() => {
    return {
      total: pages.length,
      views: pages.reduce((sum, p) => sum + p.view_count, 0),
      public: pages.filter((p) => p.is_public).length,
    };
  }, [pages]);

  const handleCopy = async (slug: string) => {
    const url = getPublicUrl(slug);
    try {
      await navigator.clipboard.writeText(url);
      toast.success("链接已复制", { description: url });
    } catch {
      toast.error("复制失败", { description: url });
    }
  };

  const handleVisibility = async (page: PageListItem) => {
    try {
      await updatePage(page.id, { is_public: !page.is_public });
      setPages((prev) =>
        prev.map((p) => (p.id === page.id ? { ...p, is_public: !p.is_public } : p))
      );
      toast.success(page.is_public ? "页面已设为私有" : "页面已公开");
    } catch {
      toast.error("操作失败", { description: "请稍后重试" });
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deletePage(deleteTarget.id);
      setPages((prev) => prev.filter((p) => p.id !== deleteTarget.id));
      toast.success("页面已删除");
    } catch {
      toast.error("删除失败");
    } finally {
      setDeleteTarget(null);
    }
  };

  if (loading) {
    return (
      <div className="relative flex-1 bg-paper px-4 py-8 pt-32 sm:px-6 lg:px-8">
        <DotGrid className="opacity-[0.04]" size={24} />
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="h-10 w-48 animate-pulse bg-ink/10" />
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-56 border-2 border-ink bg-white p-5 shadow-brutal">
                <div className="h-6 w-3/4 bg-ink/10" />
                <div className="mt-4 h-4 w-1/2 bg-ink/10" />
                <div className="mt-2 h-4 w-2/3 bg-ink/10" />
                <div className="mt-8 h-9 w-24 bg-ink/10" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex-1 bg-paper px-4 py-8 pt-28 sm:px-6 lg:px-8">
      <DotGrid className="opacity-[0.04]" size={24} />
      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeading tag="我的页面" title="管理你的" highlight="发布" align="left" />

        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-6 border-2 border-pop bg-pop/10 p-4 text-sm font-semibold text-pop"
          >
            {error}
          </motion.div>
        )}

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <BrutalCard variant="accent" className="text-paper">
            <p className="font-display text-xs font-bold uppercase tracking-widest text-paper/70">页面总数</p>
            <p className="mt-1 font-display text-3xl font-bold">{stats.total}</p>
          </BrutalCard>
          <BrutalCard>
            <p className="font-display text-xs font-bold uppercase tracking-widest text-subtle">总浏览量</p>
            <p className="mt-1 font-display text-3xl font-bold">{stats.views}</p>
          </BrutalCard>
          <BrutalCard variant="secondary">
            <p className="font-display text-xs font-bold uppercase tracking-widest text-ink/70">公开页面</p>
            <p className="mt-1 font-display text-3xl font-bold">{stats.public}</p>
          </BrutalCard>
        </div>

        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative max-w-md flex-1">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-subtle" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索页面标题或链接..."
              className="w-full border-2 border-ink bg-white py-3 pl-12 pr-4 font-body text-ink placeholder:text-subtle outline-none focus:bg-acid/10 focus:shadow-brutal-sm"
            />
          </div>
          <div className="flex items-center gap-3">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="border-2 border-ink bg-white px-4 py-3 font-display text-sm font-bold uppercase tracking-wide text-ink outline-none focus:bg-acid/10"
            >
              <option value="updated">最近更新</option>
              <option value="created">最近创建</option>
              <option value="views">最多浏览</option>
            </select>
            <Link to="/editor">
              <BrutalButton>
                <Plus className="h-4 w-4" />
                新建
              </BrutalButton>
            </Link>
          </div>
        </div>

        {filtered.length === 0 ? (
          <BrutalCard className="mt-8 py-16 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center border-2 border-ink bg-acid">
              <Plus className="h-8 w-8 text-ink" />
            </div>
            <h3 className="font-display text-xl font-bold">还没有页面</h3>
            <p className="mx-auto mt-2 max-w-md text-subtle">
              {query ? "没有找到匹配的页面，换个关键词试试。" : "创建你的第一个 HTML 页面并发布吧。"}
            </p>
            {!query && (
              <Link to="/editor" className="mt-6 inline-block">
                <BrutalButton>创建第一个页面</BrutalButton>
              </Link>
            )}
          </BrutalCard>
        ) : (
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { staggerChildren: 0.06 } },
            }}
            className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3"
          >
            {filtered.map((page) => (
              <motion.div
                key={page.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
                }}
              >
                <BrutalCard className="flex h-full flex-col">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <h2 className="line-clamp-1 font-display text-lg font-bold">{page.title || "未命名页面"}</h2>
                    <span
                      className={`shrink-0 border-2 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                        page.is_public ? "border-ink bg-acid text-ink" : "border-ink bg-ink text-paper"
                      }`}
                    >
                      {page.is_public ? "公开" : "私有"}
                    </span>
                  </div>

                  <div className="mb-5 space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-subtle">链接后缀</span>
                      <span className="font-mono font-semibold text-ink">/{page.slug}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-subtle">浏览量</span>
                      <span className="font-semibold text-ink">{page.view_count}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-subtle">更新于</span>
                      <span className="font-semibold text-ink">{new Date(page.updated_at).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="mt-auto flex flex-wrap gap-2">
                    <BrutalButton size="sm" variant="outline" onClick={() => handleCopy(page.slug)}>
                      <Copy className="h-4 w-4" />
                    </BrutalButton>
                    <a href={getPublicUrl(page.slug)} target="_blank" rel="noopener noreferrer">
                      <BrutalButton size="sm" variant="outline">
                        <ExternalLink className="h-4 w-4" />
                      </BrutalButton>
                    </a>
                    <BrutalButton size="sm" variant="outline" onClick={() => navigate(`/editor?id=${page.id}`)}>
                      <Pencil className="h-4 w-4" />
                    </BrutalButton>
                    <BrutalButton
                      size="sm"
                      variant="outline"
                      onClick={() => handleVisibility(page)}
                      className="ml-auto"
                    >
                      {page.is_public ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </BrutalButton>
                    <BrutalButton size="sm" variant="pop" onClick={() => setDeleteTarget(page)}>
                      <Trash2 className="h-4 w-4" />
                    </BrutalButton>
                  </div>
                </BrutalCard>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      <Dialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display text-2xl font-bold">确认删除？</DialogTitle>
            <DialogDescription className="text-subtle">
              页面「{deleteTarget?.title || "未命名页面"}」将被永久删除，无法恢复。
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-6 flex gap-3">
            <BrutalButton variant="outline" onClick={() => setDeleteTarget(null)}>
              取消
            </BrutalButton>
            <BrutalButton variant="pop" onClick={confirmDelete}>
              删除
            </BrutalButton>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
