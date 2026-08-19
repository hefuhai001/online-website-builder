import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Code2, Globe, Eye, Zap } from "lucide-react";
import { BrutalButton } from "../components/BrutalButton";
import { MotionBrutalCard } from "../components/BrutalCard";
import { SectionHeading } from "../components/SectionHeading";
import { DecorShape } from "../components/DecorShape";
import { DotGrid } from "../components/DotGrid";
import { templates } from "../data/templates";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function Home() {
  const featuredTemplates = templates.slice(0, 3);

  return (
    <div className="flex-1 flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden border-b-2 border-ink bg-paper pt-32 pb-20 md:pt-40 md:pb-28">
        <DotGrid className="opacity-[0.04]" size={24} />
        <DecorShape type="star" size={80} color="#FFE600" className="absolute left-[8%] top-[18%] hidden md:block" />
        <DecorShape type="blob" size={56} color="#FF2D6E" className="absolute right-[10%] top-[22%] hidden md:block" />
        <DecorShape type="square" size={48} color="#1E40FF" className="absolute bottom-[12%] left-[12%] hidden md:block" />

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-12 px-4 sm:px-6 lg:px-8 lg:flex-row lg:items-center">
          <motion.div
            initial="hidden"
            animate="show"
            variants={containerVariants}
            className="max-w-2xl text-center lg:text-left"
          >
            <motion.span
              variants={itemVariants}
              className="mb-5 inline-block border-2 border-ink bg-acid px-3 py-1 font-display text-xs font-bold uppercase tracking-widest"
            >
              Pageburst · 在线 HTML 发布平台
            </motion.span>
            <motion.h1
              variants={itemVariants}
              className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-ink md:text-6xl lg:text-7xl"
            >
              把代码变成
              <br />
              <span className="relative inline-block">
                <span className="relative z-10">可发布的网页</span>
                <span className="absolute bottom-2 left-0 right-0 h-4 bg-acid -z-0" />
              </span>
            </motion.h1>
            <motion.p variants={itemVariants} className="mt-6 text-lg text-subtle md:text-xl">
              在线编写 HTML，一键生成可访问链接。无需部署服务器，适合快速分享原型、演示页面或代码片段。
            </motion.p>
            <motion.div variants={itemVariants} className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <Link to="/register">
                <BrutalButton variant="secondary" className="group">
                  免费开始
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </BrutalButton>
              </Link>
              <Link to="/templates">
                <BrutalButton variant="outline">浏览模板</BrutalButton>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="relative w-full max-w-lg lg:max-w-xl"
          >
            <div className="relative border-2 border-ink bg-white shadow-brutal-lg">
              <div className="flex items-center gap-1.5 border-b-2 border-ink bg-ink px-4 py-2">
                <span className="h-3 w-3 rounded-full bg-pop" />
                <span className="h-3 w-3 rounded-full bg-acid" />
                <span className="h-3 w-3 rounded-full bg-electric" />
                <span className="ml-3 font-mono text-xs text-paper/70">index.html</span>
              </div>
              <div className="flex min-h-[260px] flex-col gap-3 p-5 font-mono text-sm leading-relaxed text-ink/80 md:min-h-[300px]">
                <div className="text-subtle">&lt;!-- 你的 HTML 代码 --&gt;</div>
                <div>
                  <span className="text-electric">&lt;h1&gt;</span>
                  Hello, Pageburst
                  <span className="text-electric">&lt;/h1&gt;</span>
                </div>
                <div>
                  <span className="text-electric">&lt;p&gt;</span>
                  发布只需一次点击。
                  <span className="text-electric">&lt;/p&gt;</span>
                </div>
                <div>
                  <span className="text-electric">&lt;a</span>{" "}
                  <span className="text-pop">href</span>=
                  <span className="text-ink">&quot;/p/hello&quot;</span>
                  <span className="text-electric">&gt;</span>
                  查看页面
                  <span className="text-electric">&lt;/a&gt;</span>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-5 -right-5 hidden border-2 border-ink bg-acid p-4 shadow-brutal md:block">
              <Zap className="h-6 w-6 text-ink" strokeWidth={2.5} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="relative bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="核心特性"
            title="写、预览、发布"
            highlight="一气呵成"
            description="去掉复杂流程，专注于创作本身。"
            align="center"
            className="mx-auto mb-16"
          />
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={containerVariants}
            className="grid gap-6 md:grid-cols-3"
          >
            <MotionBrutalCard variants={itemVariants}>
              <div className="mb-4 flex h-12 w-12 items-center justify-center border-2 border-ink bg-acid">
                <Code2 className="h-6 w-6 text-ink" strokeWidth={2.5} />
              </div>
              <h3 className="font-display text-xl font-bold">在线编辑</h3>
              <p className="mt-2 text-subtle">内置 CodeMirror 编辑器，支持语法高亮，实时看到你的 HTML 代码。</p>
            </MotionBrutalCard>
            <MotionBrutalCard variants={itemVariants} variant="accent">
              <div className="mb-4 flex h-12 w-12 items-center justify-center border-2 border-paper bg-paper text-ink">
                <Eye className="h-6 w-6" strokeWidth={2.5} />
              </div>
              <h3 className="font-display text-xl font-bold">实时预览</h3>
              <p className="mt-2 text-paper/80">编辑与预览并排，调整即生效，像写本地代码一样顺手。</p>
            </MotionBrutalCard>
            <MotionBrutalCard variants={itemVariants} variant="pop" className="text-paper">
              <div className="mb-4 flex h-12 w-12 items-center justify-center border-2 border-paper bg-paper text-pop">
                <Globe className="h-6 w-6" strokeWidth={2.5} />
              </div>
              <h3 className="font-display text-xl font-bold">一键发布</h3>
              <p className="mt-2 text-paper/80">生成独立链接，直接分享给任何人。无需服务器，无需配置。</p>
            </MotionBrutalCard>
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-y-2 border-ink bg-ink py-20 text-paper md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="使用流程"
            title="三步开始"
            highlight="发布"
            description="从灵感到上线，只需要一杯咖啡的时间。"
            align="center"
            className="mx-auto mb-16"
          />
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { step: "01", title: "编写 HTML", desc: "在编辑器中直接写代码，或使用模板快速开始。" },
              { step: "02", title: "实时预览", desc: "右侧 iframe 即时渲染，随时确认最终效果。" },
              { step: "03", title: "生成链接", desc: "点击发布，获得可分享的独立访问地址。" },
            ].map((item, index) => (
              <div key={item.step} className="relative flex flex-col items-center text-center">
                <span className="flex h-16 w-16 items-center justify-center border-2 border-paper bg-acid font-display text-2xl font-bold text-ink">
                  {item.step}
                </span>
                {index < 2 && (
                  <div className="absolute top-8 left-[60%] hidden h-0.5 w-[calc(80%-2rem)] bg-paper/30 md:block" />
                )}
                <h3 className="mt-6 font-display text-xl font-bold">{item.title}</h3>
                <p className="mt-2 max-w-xs text-paper/70">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates teaser */}
      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="模板市场"
            title="从模板"
            highlight="快速启动"
            description="挑选一个喜欢的起点，然后按你的想法自由修改。"
            align="center"
            className="mx-auto mb-16"
          />
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={containerVariants}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {featuredTemplates.map((template) => (
              <MotionBrutalCard key={template.id} variants={itemVariants} className="flex flex-col overflow-hidden p-0">
                <div
                  className="h-40 border-b-2 border-ink"
                  style={{ backgroundColor: template.previewColor }}
                />
                <div className="p-5">
                  <span className="inline-block border-2 border-ink bg-acid px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                    {template.category}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold">{template.title}</h3>
                  <p className="mt-1 text-sm text-subtle">{template.description}</p>
                </div>
              </MotionBrutalCard>
            ))}
          </motion.div>
          <div className="mt-12 text-center">
            <Link to="/templates">
              <BrutalButton variant="outline">查看全部模板</BrutalButton>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden border-t-2 border-ink bg-acid py-20 md:py-28">
        <DotGrid className="opacity-[0.08]" size={32} />
        <DecorShape type="arrow" size={72} color="#111111" className="absolute right-[10%] top-[20%] hidden lg:block" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            准备好发布你的下一个页面了吗？
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-ink/80">
            加入 Pageburst，把创意快速变成可访问的网页。
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/register">
              <BrutalButton>免费注册</BrutalButton>
            </Link>
            <Link to="/templates">
              <BrutalButton variant="outline">浏览模板</BrutalButton>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
