// 站点页脚：四栏布局（品牌 / 产品 / 资源 / 联系）与版权信息。
import { Link } from "react-router-dom";
import { Zap } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t-2 border-ink bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2 font-display text-xl font-bold">
              <span className="flex h-8 w-8 items-center justify-center bg-acid text-ink">
                <Zap size={18} strokeWidth={3} />
              </span>
              Pageburst
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-paper/70">
              把 HTML 代码变成可访问的网页。为创作者、设计师和前端开发者打造的发布平台。
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-widest text-acid">产品</h4>
            <ul className="mt-4 space-y-2 text-sm text-paper/80">
              <li><Link to="/templates" className="hover:text-acid hover:underline">模板市场</Link></li>
              <li><Link to="/editor" className="hover:text-acid hover:underline">编辑器</Link></li>
              <li><Link to="/dashboard" className="hover:text-acid hover:underline">我的页面</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-widest text-pop">资源</h4>
            <ul className="mt-4 space-y-2 text-sm text-paper/80">
              <li><a href="#" className="hover:text-pop hover:underline">文档</a></li>
              <li><a href="#" className="hover:text-pop hover:underline">更新日志</a></li>
              <li><a href="#" className="hover:text-pop hover:underline">社区</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-widest text-electric">联系</h4>
            <ul className="mt-4 space-y-2 text-sm text-paper/80">
              <li><a href="#" className="hover:text-electric hover:underline">关于我们</a></li>
              <li><a href="#" className="hover:text-electric hover:underline">反馈建议</a></li>
              <li><a href="#" className="hover:text-electric hover:underline">Twitter / X</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-paper/20 pt-8 sm:flex-row">
          <p className="text-xs text-paper/50">© {new Date().getFullYear()} Pageburst. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-paper/50">
            <a href="#" className="hover:text-paper">隐私政策</a>
            <a href="#" className="hover:text-paper">服务条款</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
