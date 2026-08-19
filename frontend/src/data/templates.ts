export interface Template {
  id: string;
  title: string;
  category: "landing" | "portfolio" | "email" | "resume";
  description: string;
  html: string;
  previewColor: string;
}

export const templates: Template[] = [
  {
    id: "minimal-landing",
    title: "极简落地页",
    category: "landing",
    description: "干净的单栏落地页，适合产品发布和活动报名。",
    previewColor: "#1E40FF",
    html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>极简落地页</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: system-ui, -apple-system, sans-serif; background: #FAFAFA; color: #111; }
    header { padding: 80px 24px; text-align: center; background: #FFE600; border-bottom: 4px solid #111; }
    h1 { font-size: 48px; letter-spacing: -1px; margin-bottom: 16px; }
    p { font-size: 18px; color: #333; }
    main { max-width: 720px; margin: 60px auto; padding: 0 24px; }
    .cta { display: inline-block; margin-top: 32px; padding: 16px 32px; background: #111; color: #FAFAFA; text-decoration: none; font-weight: bold; border: 3px solid #111; box-shadow: 4px 4px 0 #FF2D6E; }
    footer { text-align: center; padding: 40px; color: #666; border-top: 2px solid #111; margin-top: 80px; }
  </style>
</head>
<body>
  <header>
    <h1>你的产品，值得拥有更好的落地页</h1>
    <p>使用 Pageburst 几分钟内即可发布上线。</p>
    <a href="#" class="cta">立即开始</a>
  </header>
  <main>
    <h2>核心特性</h2>
    <ul style="margin-top: 20px; line-height: 2;">
      <li>纯 HTML，完全可控</li>
      <li>一键生成公开链接</li>
      <li>实时预览，所见即所得</li>
    </ul>
  </main>
  <footer>© Pageburst</footer>
</body>
</html>`,
  },
  {
    id: "portfolio",
    title: "作品集",
    category: "portfolio",
    description: "展示项目与技能，适合设计师与开发者。",
    previewColor: "#FF2D6E",
    html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>作品集</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: system-ui, sans-serif; background: #fff; color: #111; padding: 40px; }
    h1 { font-size: 56px; border-bottom: 4px solid #111; padding-bottom: 16px; margin-bottom: 24px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; margin-top: 40px; }
    .card { border: 3px solid #111; padding: 24px; box-shadow: 4px 4px 0 #1E40FF; }
    .card h3 { margin-bottom: 8px; }
    .tag { display: inline-block; padding: 4px 8px; background: #FFE600; border: 2px solid #111; font-size: 12px; font-weight: bold; margin-top: 12px; }
  </style>
</head>
<body>
  <h1>你好，我是创作者。</h1>
  <p>这里是我的精选项目。</p>
  <div class="grid">
    <div class="card">
      <h3>品牌重设计</h3>
      <p>为新消费品牌打造全新视觉系统。</p>
      <span class="tag">设计</span>
    </div>
    <div class="card">
      <h3>SaaS 后台</h3>
      <p>复杂数据仪表盘的产品设计。</p>
      <span class="tag">产品</span>
    </div>
    <div class="card">
      <h3>创意网站</h3>
      <p>沉浸式网页体验与动效实现。</p>
      <span class="tag">前端</span>
    </div>
  </div>
</body>
</html>`,
  },
  {
    id: "product-launch",
    title: "产品发布页",
    category: "landing",
    description: "大图 + 特性列表，适合新产品上线。",
    previewColor: "#111111",
    html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>产品发布</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: system-ui, sans-serif; background: #111; color: #FAFAFA; }
    .hero { padding: 100px 24px; text-align: center; background: #1E40FF; border-bottom: 4px solid #FAFAFA; }
    .hero h1 { font-size: 52px; margin-bottom: 20px; }
    .features { display: flex; flex-wrap: wrap; justify-content: center; gap: 24px; padding: 60px 24px; }
    .feature { border: 3px solid #FAFAFA; padding: 24px; width: 260px; }
    .feature strong { color: #FFE600; font-size: 20px; }
  </style>
</head>
<body>
  <div class="hero">
    <h1>全新一代发布体验</h1>
    <p>更快、更酷、更自由。</p>
  </div>
  <div class="features">
    <div class="feature"><strong>极速</strong><p>秒级发布，即时访问。</p></div>
    <div class="feature"><strong>安全</strong><p>公开/私有，自由控制。</p></div>
    <div class="feature"><strong>开放</strong><p>纯 HTML，没有黑盒。</p></div>
  </div>
</body>
</html>`,
  },
  {
    id: "email-newsletter",
    title: "邮件简报",
    category: "email",
    description: "居中对齐的邮件风格页面，适合内容发布。",
    previewColor: "#10B981",
    html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>邮件简报</title>
  <style>
    body { font-family: Georgia, serif; background: #f3f4f6; color: #111; padding: 40px 20px; }
    .container { max-width: 600px; margin: 0 auto; background: #fff; border: 3px solid #111; padding: 48px; box-shadow: 6px 6px 0 #111; }
    h1 { font-size: 32px; margin-bottom: 16px; }
    p { line-height: 1.8; margin-bottom: 16px; }
    .button { display: inline-block; padding: 12px 24px; background: #FF2D6E; color: #fff; text-decoration: none; font-weight: bold; border: 2px solid #111; }
  </style>
</head>
<body>
  <div class="container">
    <h1>本期精选</h1>
    <p>欢迎来到 Pageburst 周报。本周我们更新了模板市场和编辑器体验。</p>
    <p>你可以直接从模板创建页面，也可以手写 HTML 完全自定义。</p>
    <a href="#" class="button">阅读更多</a>
  </div>
</body>
</html>`,
  },
  {
    id: "resume",
    title: "个人简历",
    category: "resume",
    description: "简洁大气的在线简历，方便分享链接。",
    previewColor: "#F59E0B",
    html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>个人简历</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: system-ui, sans-serif; background: #FAFAFA; color: #111; line-height: 1.6; }
    .wrap { max-width: 760px; margin: 60px auto; padding: 48px; background: #fff; border: 3px solid #111; box-shadow: 6px 6px 0 #FFE600; }
    h1 { font-size: 42px; margin-bottom: 8px; }
    h2 { font-size: 20px; margin-top: 28px; border-bottom: 2px solid #111; padding-bottom: 8px; }
    .meta { color: #666; margin-bottom: 24px; }
    ul { margin: 12px 0 0 20px; }
    li { margin-bottom: 8px; }
  </style>
</head>
<body>
  <div class="wrap">
    <h1>你的名字</h1>
    <p class="meta">前端工程师 / 设计师</p>
    <h2>工作经历</h2>
    <ul>
      <li><strong>某科技公司</strong> — 高级前端工程师（2022-至今）</li>
      <li><strong>创意工作室</strong> — UI 设计师（2020-2022）</li>
    </ul>
    <h2>技能</h2>
    <p>React, TypeScript, Tailwind CSS, Figma, 动效设计</p>
    <h2>教育</h2>
    <p>某某大学 · 计算机科学学士</p>
  </div>
</body>
</html>`,
  },
  {
    id: "event-page",
    title: "活动报名页",
    category: "landing",
    description: "时间线 + 报名信息，适合线下活动或线上直播。",
    previewColor: "#8B5CF6",
    html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>活动报名</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: system-ui, sans-serif; background: #FAFAFA; color: #111; }
    .hero { background: #FFE600; padding: 80px 24px; text-align: center; border-bottom: 4px solid #111; }
    .hero h1 { font-size: 48px; }
    .details { max-width: 640px; margin: 40px auto; padding: 0 24px; }
    .row { display: flex; justify-content: space-between; padding: 16px 0; border-bottom: 2px solid #111; }
    .cta { display: block; margin: 40px auto; width: fit-content; padding: 16px 40px; background: #111; color: #FAFAFA; text-decoration: none; font-weight: bold; border: 3px solid #111; box-shadow: 4px 4px 0 #FF2D6E; }
  </style>
</head>
<body>
  <div class="hero">
    <h1>创作者大会 2026</h1>
    <p>12 月 15 日 · 线上直播</p>
  </div>
  <div class="details">
    <div class="row"><span>时间</span><strong>12 月 15 日 19:00</strong></div>
    <div class="row"><span>形式</span><strong>线上直播 + 回放</strong></div>
    <div class="row"><span>票价</span><strong>免费</strong></div>
    <a href="#" class="cta">立即报名</a>
  </div>
</body>
</html>`,
  },
];

export const templateCategories = [
  { value: "all", label: "全部" },
  { value: "landing", label: "落地页" },
  { value: "portfolio", label: "作品集" },
  { value: "email", label: "邮件" },
  { value: "resume", label: "简历" },
];
