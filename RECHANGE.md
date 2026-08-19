# Pageburst 前端商业化重设计

## 1. 项目目标与范围

把现有「HTML 发布平台」升级为面向创作者/设计师的商业化产品 **Pageburst**，采用 **新粗野主义 / 潮牌视觉风格 + 浅色优先主题**。一次性整体替换所有前端页面与组件（大爆炸式），并新增 Landing 首页、模板市场两个营销页面。

**涉及页面：**
- 营销页：Landing 首页 `/`、模板市场 `/templates`
- 认证页：登录 `/login`、注册 `/register`
- 工具页：编辑器 `/editor`、我的页面 `/dashboard`、页面预览 `/view/:slug`
- 全局：Header、Footer、页面切换动效、Toast 反馈、移动端菜单

**保留/复用：**
- React 19 + Vite + TypeScript + Tailwind CSS + react-router-dom v7
- Framer Motion（继续负责入场/切换/悬停动效）
- `useAuth` 认证逻辑、`api.ts` 拦截器、`auth.service.ts`、`page.service.ts`
- `HtmlEditor` 的 CodeMirror 封装，仅做主题/边框适配

**后端变更：**
- 本次以纯前端改造为主，后端接口保持不变。
- 模板市场第一期用前端静态 JSON 数据，避免阻塞上线；后续再决定是否接入后端模板表。
- 可选小修：`types/index.ts` 里 `is_public` 的 `number/boolean` 不一致问题顺手对齐。

## 2. 设计系统

### 2.1 视觉方向（新粗野主义 + 潮牌）
- **高对比：** 大面积近黑 `#111111` / 近白 `#FAFAFA` / 亮黄 `#FFE600` / 电粉 `#FF2D6E` / 克莱因蓝 `#1E40FF`。
- **硬边阴影：** 所有卡片/按钮使用 `box-shadow: 4px 4px 0 0 #111111`，hover 时位移 `-2px -2px / 6px 6px`，营造粗野主义拼贴感。
- **厚重描边：** 2px 实线黑色边框，极少圆角（按钮/输入框用 `rounded-none` 或 `rounded-sm`）。
- **大字排版：** Display 字体使用 `Space Grotesk`（Google Fonts），正文使用系统无衬线堆栈；标题使用超大字号、紧凑行高、全大写辅助标签。
- **几何装饰：** 页面四周散落倾斜的色块、粗描边星形/箭头 SVG、半调网格背景（CSS `radial-gradient`），不使用玻璃拟物和柔和渐变。

### 2.2 设计令牌（CSS 变量 + Tailwind 扩展）

更新 `frontend/src/index.css` 与 `frontend/tailwind.config.js`：

```js
// tailwind.config.js 新增
colors: {
  ink: '#111111',
  paper: '#FAFAFA',
  acid: '#FFE600',
  pop: '#FF2D6E',
  electric: '#1E40FF',
  muted: '#6B7280',
  border: '#111111',
}
fontFamily: {
  display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
  mono: ['ui-monospace', 'SFMono-Regular', 'Consolas', 'monospace'],
}
boxShadow: {
  brutal: '4px 4px 0 0 #111111',
  'brutal-hover': '6px 6px 0 0 #111111',
  'brutal-sm': '2px 2px 0 0 #111111',
}
borderRadius: {
  none: '0',
  sm: '2px',
}
```

CSS 变量映射到上述令牌，所有页面与组件统一使用 `bg-paper text-ink border-2 border-ink shadow-brutal` 等类名。

### 2.3 shadcn/ui 接入策略

当前项目使用 Tailwind v3.4 + React 19。为避免 Tailwind v4 升级带来的不可控风险，采用 **手动接入 shadcn/ui 基础**：
1. 安装 `lucide-react`、`class-variance-authority`、`clsx`、`tailwind-merge`、`tailwindcss-animate`。
2. 新增 `frontend/src/lib/utils.ts` 提供 `cn()` 工具函数。
3. 在 `index.css` 里写入 shadcn 的 `@layer base` CSS variables（映射到我们的粗野主义色板）。
4. 按需 `npx shadcn add button card input dialog dropdown-menu badge separator sheet toast` 等组件，安装后立即替换其默认圆角/阴影为 brutal 风格。

这样既能使用 shadcn 的无障碍原始组件（Radix），又能完全掌控视觉风格。

### 2.4 通用组件清单

| 组件 | 文件 | 说明 |
|------|------|------|
| `BrutalButton` | `components/BrutalButton.tsx` | 带硬阴影、厚重边框、悬停位移的按钮，支持 primary/acid/pop/outline/ghost 变体 |
| `BrutalCard` | `components/BrutalCard.tsx` | 硬边卡片，支持 hover 抬升、不同强调色、可选「胶带」装饰 |
| `BrutalInput` / `BrutalTextarea` | `components/BrutalInput.tsx` | 2px 实线边框、focus 时黄色背景、内置 Label 与错误提示 |
| `SectionHeading` | `components/SectionHeading.tsx` | 大标题 + 黄色高亮块 + 小标签 |
| `DecorShape` | `components/DecorShape.tsx` | 可复用的旋转几何装饰块（Star / Arrow / Blob） |
| `DotGrid` | `components/DotGrid.tsx` | 半调网格背景 |
| `PageTransition` | `components/PageTransition.tsx` | 路由级 Framer Motion 页面切换（替换现有 App.tsx 内联） |
| `Footer` | `components/Footer.tsx` | 四栏 Footer：品牌、产品、资源、社交 |
| `MobileNav` | `components/MobileNav.tsx` | Sheet 抽屉式移动端导航 |
| `Toaster` | `components/ui/sonner.tsx` | 操作成功/失败反馈 toast |

## 3. 页面级实现

### 3.1 Landing 首页 `/`（新 Home）

结构：
1. **Hero**：左侧大标题「把代码变成可发布的网页」+ 黄色高亮词，右侧 CodeMirror 编辑器 mock + 预览窗口 mock（使用静态图片/CSS），CTA 为「免费开始」。
2. **Logo strip**：合作/适用场景图标条（可放占位 SVG）。
3. **Features**：三列粗野卡片，展示「在线编辑 / 一键发布 / 实时预览」。
4. **How it works**：三步时间线，带编号圆点和倾斜连接器。
5. **Templates teaser**：展示 3-4 个模板卡片，链接至 `/templates`。
6. **CTA section**：大号文字 + 双按钮（注册 / 查看模板）。
7. **Footer**：完整 Footer。

动效：Hero 文字 stagger reveal；卡片滚动进入时从下方滑入并带阴影；装饰块持续缓慢旋转/漂浮。

### 3.2 模板市场 `/templates`（新增）

- 顶部大标题 + 搜索框 + 分类筛选标签（全部 / 落地页 / 作品集 / 邮件 / 简历）。
- 模板网格，每个模板用 `BrutalCard`，带预览图、标题、标签、「使用模板」按钮。
- 点击按钮后：未登录 → 跳转 `/login?redirect=/editor?template=xxx`；已登录 → 跳转 `/editor?template=xxx` 并预填 HTML。
- 数据第一期写死在前端 `frontend/src/data/templates.ts`（6-8 个示例模板）。

### 3.3 登录 `/login` & 注册 `/register`

- 居中 BrutalCard，卡片左侧（桌面）放品牌插画/装饰，右侧放表单。
- 表单字段：用户名、密码、（注册）确认密码、（注册）服务条款复选框。
- 增加密码强度条（注册）、字段级错误提示、提交 loading、错误 toast。
- 注册成功后自动登录并跳转 `/editor`。
- 新增「已有账号？登录 / 还没有账号？注册」链接。

### 3.4 编辑器 `/editor`

- **顶部工具栏**：左侧品牌Logo返回首页，中间标题输入 + slug 输入 + 可见性开关，右侧「保存草稿」+「发布」按钮（主 CTA 用 acid 黄色）。
- **工作区**：桌面端左右分栏（代码 / 预览），可拖拽调整宽度；移动端 tab 切换。
- **发布成功面板**：Slide-over 或 Dialog 展示链接、复制按钮、打开、去 Dashboard。
- **编辑模式**：支持 `/editor?id=<pageId>` 加载已有页面并调用 `PUT /api/pages/:id` 更新（现有 `updatePage` 终于启用）。
- 默认进入编辑器时给一个空白模板或从 query `template` 读取预填充 HTML。

### 3.5 我的页面 `/dashboard`

- 顶部统计行：页面总数、总浏览量、最近更新（可选）。
- 搜索框 + 排序下拉 + 「新建页面」按钮。
- 页面卡片网格：标题、slug、公开/私有 badge、浏览量、更新时间。
- 操作：查看、编辑、复制链接、删除（确认 Dialog，不再用 `confirm()`）。
- 空状态：插画风 + 文案 + CTA。
- 加载状态：骨架屏卡片。

### 3.6 预览页 `/view/:slug`

- 保留 iframe 占主体，但在顶部增加品牌工具栏：标题、打开新标签、复制链接、返回 Dashboard（登录时）。
- 增加加载状态和 404 状态页（粗野主义插画 + 文案）。
- 未找到或私有时显示友好错误页。

## 4. 路由调整

`frontend/src/App.tsx`：
- 新增 `/templates` 路由。
- `/editor` 支持可选 query `?id=` 和 `?template=`。
- 保留 `/view/:slug`、登录注册、404 回退。
- 用 `PageTransition` 替换现有内联 `motion.div` 切换动画。

## 5. 动效与交互策略

- **页面切换**：`AnimatePresence` + 轻微上下位移 + 透明度，时长 250ms，避免等待感。
- **滚动揭示**：使用 `framer-motion` 的 `whileInView` 做 section 入场，stagger children。
- **悬停/点击**：按钮/卡片统一使用 `whileHover={{ y: -2, x: -2 }}` + `boxShadow` 变深，`whileTap={{ scale: 0.98 }}`。
- **装饰元素**：缓慢旋转漂浮，使用 CSS `@keyframes` 减少 JS 重排。
- **编辑器**：拖拽分割线时实时更新 flex 比例；预览 iframe 使用 `srcDoc` 保持即时渲染。
- **限制**：不使用 GSAP，避免新增大型依赖。

## 6. 响应式与无障碍

- 移动优先：所有页面在小屏下保持可用，编辑器自动切换为 Tab 切换，导航使用 Sheet 抽屉。
- 颜色对比：主文字 `#111` 在 `#FAFAFA` 上对比度远高于玻璃拟物旧版。
- Focus 状态：所有交互元素使用 3px solid `electric` outline offset。
- 表单：每个输入框关联 `<label>`，错误信息通过 `aria-describedby` 关联。
- 减少动效：通过 `prefers-reduced-motion` 关闭装饰漂浮与页面切换。

## 7. 依赖变更

新增 `frontend` 依赖：
```bash
npm install -w frontend lucide-react class-variance-authority clsx tailwind-merge tailwindcss-animate
```

按需添加 shadcn 组件（在前端目录）：
```bash
npx shadcn add button card input label badge dialog dropdown-menu separator sheet sonner
```

Google Fonts 通过 `frontend/index.html` 引入 `Space Grotesk`。

## 8. 文件变更总览

**新增：**
- `frontend/src/lib/utils.ts`
- `frontend/src/components/BrutalButton.tsx`
- `frontend/src/components/BrutalCard.tsx`
- `frontend/src/components/BrutalInput.tsx`
- `frontend/src/components/SectionHeading.tsx`
- `frontend/src/components/DecorShape.tsx`
- `frontend/src/components/DotGrid.tsx`
- `frontend/src/components/PageTransition.tsx`
- `frontend/src/components/Footer.tsx`
- `frontend/src/components/MobileNav.tsx`
- `frontend/src/components/ui/*`（shadcn 组件）
- `frontend/src/data/templates.ts`
- `frontend/src/pages/Templates.tsx`
- `frontend/src/pages/NotFound.tsx`（可选）

**重写：**
- `frontend/src/index.css`
- `frontend/src/index.html`
- `frontend/tailwind.config.js`
- `frontend/src/App.tsx`
- `frontend/src/components/Header.tsx`
- `frontend/src/pages/Home.tsx`
- `frontend/src/pages/Login.tsx`
- `frontend/src/pages/Register.tsx`
- `frontend/src/pages/Editor.tsx`
- `frontend/src/pages/Dashboard.tsx`
- `frontend/src/pages/ViewPage.tsx`

**小改：**
- `frontend/src/types/index.ts`（对齐 `is_public`）
- `frontend/src/services/page.service.ts`（如需要模板加载可扩展）

## 9. 实施顺序（大爆炸内的执行顺序）

1. **设计系统搭建**：Tailwind 令牌、index.css、字体、shadcn 基础、通用组件（Button/Card/Input）。
2. **全局壳**：Header、Footer、MobileNav、PageTransition、Toaster。
3. **营销页**：Landing、Templates。
4. **认证页**：Login、Register。
5. **工具页**：Dashboard、Editor（含编辑模式）、ViewPage。
6. **联调**：修复类型、lint、路由、动效、响应式。
7. **验证**：`npm run lint`、`npm run build`、手动跑通注册→创建→Dashboard→预览→编辑→模板使用全流程。

## 10. 验证标准

- `npm run lint`（oxlint）无新增错误。
- `npm run build` 通过 TypeScript 检查。
- 注册/登录/登出流程正常。
- 创建、编辑、删除、预览页面流程正常。
- Landing 与 Templates 在桌面端与移动端视觉正确。
- 所有页面无明显布局错乱或控制台报错。

## 11. 风险与备选

- **shadcn/ui + Tailwind 3**：若 shadcn CLI 强制要求 Tailwind v4，则在同一分支内升级 Tailwind 至 v4，并迁移 `tailwind.config.js` 到 CSS 配置；本次大爆炸改造允许这种一次性迁移。
- **React 19 兼容性**：shadcn 与 Radix 新版本已支持 React 19；如遇到警告，锁定兼容版本。
- **模板数据**：第一期为静态 JSON；若后续需要动态模板，再开后端模板表与接口。