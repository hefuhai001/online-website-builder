import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, ArrowRight, LayoutTemplate } from "lucide-react";
import { BrutalButton } from "../components/BrutalButton";
import { MotionBrutalCard } from "../components/BrutalCard";
import { SectionHeading } from "../components/SectionHeading";
import { DotGrid } from "../components/DotGrid";
import { templates, templateCategories } from "../data/templates";
import { useAuth } from "../hooks/useAuth";

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
};

export function Templates() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = useMemo(() => {
    return templates.filter((t) => {
      const matchesCategory = category === "all" || t.category === category;
      const matchesQuery =
        t.title.toLowerCase().includes(query.toLowerCase()) ||
        t.description.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  const handleUse = (id: string) => {
    const target = `/editor?template=${id}`;
    if (isAuthenticated) {
      navigate(target);
    } else {
      navigate(`/login?redirect=${encodeURIComponent(target)}`);
    }
  };

  return (
    <div className="flex-1 flex flex-col">
      <section className="relative border-b-2 border-ink bg-paper pt-32 pb-16 md:pt-40 md:pb-24">
        <DotGrid className="opacity-[0.04]" size={24} />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="模板市场"
            title="选一个"
            highlight="起点"
            description="从模板开始，再按你的想法自由修改。所有模板都是纯 HTML，完全可控。"
            align="center"
            className="mx-auto mb-10"
          />

          <div className="mx-auto flex max-w-2xl flex-col gap-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-subtle" />
              <input
                type="text"
                placeholder="搜索模板..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full border-2 border-ink bg-white py-3.5 pl-12 pr-4 font-body text-ink placeholder:text-subtle outline-none focus:bg-acid/10 focus:shadow-brutal-sm"
              />
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {templateCategories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setCategory(cat.value)}
                  className={`border-2 border-ink px-3 py-1.5 font-display text-xs font-bold uppercase tracking-wide transition-all ${
                    category === cat.value
                      ? "bg-ink text-paper shadow-brutal-sm"
                      : "bg-paper text-ink hover:bg-acid"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="flex-1 bg-paper py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="mx-auto max-w-md text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center border-2 border-ink bg-acid">
                <LayoutTemplate className="h-8 w-8 text-ink" />
              </div>
              <h3 className="font-display text-xl font-bold">没有找到匹配的模板</h3>
              <p className="mt-2 text-subtle">换个关键词或分类试试。</p>
            </div>
          ) : (
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-40px" }}
              variants={containerVariants}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((template) => (
                <MotionBrutalCard
                  key={template.id}
                  variants={itemVariants}
                  className="flex flex-col overflow-hidden p-0"
                >
                  <div
                    className="h-44 border-b-2 border-ink"
                    style={{ backgroundColor: template.previewColor }}
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-block border-2 border-ink bg-acid px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                        {template.category}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold">{template.title}</h3>
                    <p className="mt-1 flex-1 text-sm text-subtle">{template.description}</p>
                    <div className="mt-5 flex items-center gap-3">
                      <BrutalButton size="sm" onClick={() => handleUse(template.id)}>
                        使用模板
                        <ArrowRight className="h-4 w-4" />
                      </BrutalButton>
                    </div>
                  </div>
                </MotionBrutalCard>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      <section className="border-t-2 border-ink bg-ink py-12 text-paper">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold">想从头开始创作？</h2>
          <p className="mx-auto mt-2 max-w-lg text-paper/70">直接打开编辑器，写下你的 HTML 代码。</p>
          <div className="mt-6 flex justify-center gap-4">
            <Link to={isAuthenticated ? "/editor" : "/login?redirect=/editor"}>
              <BrutalButton variant="secondary">打开编辑器</BrutalButton>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
