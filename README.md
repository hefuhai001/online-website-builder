# Pageburst · 在线 HTML 发布平台

在线编写 HTML 代码，一键发布成**独立可访问的链接**，无需服务器、无需配置。适合快速分享原型、演示页面、代码片段或小作品集。

支持 **PWA**，可安装到手机主屏 / 桌面，作为独立应用使用。

- 在线编辑器（CodeMirror）与实时预览
- 一键发布，生成公开链接 `/p/:slug`
- 我的页面管理：创建、编辑、删除、复制链接、浏览量统计
- 模板市场：从现成模板快速起步
- 移动端优先的响应式布局，支持安装为 PWA

## 界面预览

<img src="preview/Snipaste_2026-08-21_11-16-48.png" alt="首页" width="720" />

<img src="preview/Snipaste_2026-08-21_11-17-25.png" alt="模板市场" width="720" />

<img src="preview/Snipaste_2026-08-21_11-17-31.png" alt="编辑器" width="720" />

<img src="preview/Snipaste_2026-08-21_11-17-52.png" alt="我的页面" width="720" />

<img src="preview/Snipaste_2026-08-21_11-18-35.png" alt="移动端页面" width="360" />

## 技术栈

| 层 | 技术 |
| --- | --- |
| 前端 | React 19 · Vite 8 · TypeScript · Tailwind CSS 3 · react-router-dom v7 · Framer Motion · CodeMirror · vite-plugin-pwa |
| 后端 | Node.js 22 · Express 4 · better-sqlite3 · JWT · bcryptjs · zod |
| 部署 | Docker Compose · Nginx（静态托管 + 反向代理） |

## 项目结构

```
.
├── backend/                  # Express + SQLite 后端
│   ├── src/
│   │   ├── routes/           # /api/auth、/api/pages、/p（公开页面）
│   │   ├── controllers/      # 业务逻辑
│   │   ├── models/           # 数据访问层
│   │   ├── middleware/       # JWT 鉴权、错误处理
│   │   └── config/           # 数据库、鉴权配置
│   ├── .env.example          # 后端环境变量示例
│   └── Dockerfile
├── frontend/                 # React 单页应用
│   ├── src/
│   │   ├── pages/            # 首页、模板、登录/注册、编辑器、Dashboard、预览
│   │   ├── components/       # 粗野主义设计系统组件
│   │   ├── services/         # API 封装（axios）
│   │   ├── hooks/            # 认证、安装提示等逻辑
│   │   └── data/             # 模板静态数据
│   ├── nginx.conf            # 生产 Nginx 配置（SPA 回退 + 反向代理）
│   ├── vite.config.ts        # Vite + PWA 配置
│   └── Dockerfile
├── data/                     # SQLite 数据文件（Docker 挂载，持久化）
├── docker-compose.yml        # 一键部署编排
├── RECHANGE.md               # 前端商业化重设计规范
└── package.json              # npm workspaces（含前后端开发脚本）
```

## 快速开始

### 本地开发

需要 Node.js 22+。

```bash
# 1. 安装依赖（npm workspaces，根目录一条命令装完前后端）
npm install

# 2. 同时启动前后端
npm run dev
```

- 前端开发服务器：<http://localhost:5174>
- 后端 API：<http://localhost:3001>
- 开发模式由 Vite 代理 `/api` 与 `/p` 到后端，跨域无需额外配置。

也可以分开启动：

```bash
npm run dev:backend   # 后端，tsx watch，端口 3001
npm run dev:frontend  # 前端，Vite，端口 5174
```

### Docker 一键部署

```bash
docker compose up -d --build
```

访问 <http://localhost:8080>。数据保存在宿主机 `./data` 目录，容器重建不丢失。

其他命令：

```bash
npm run docker:down    # 停止容器（数据保留）
npm run docker:logs    # 查看日志
```

## 环境变量

### 后端（`backend/.env`，参考 `.env.example`）

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `PORT` | `3001` | 后端监听端口 |
| `DATABASE_URL` | `../data/data.sqlite` | SQLite 文件路径（相对 backend 目录；统一使用仓库根目录 `data/data.sqlite`，与 Docker 部署一致） |
| `JWT_SECRET` | 开发默认值 | JWT 签名密钥，**生产环境务必通过环境变量覆盖** |
| `JWT_EXPIRES_IN` | `7d` | Token 有效期 |
| `NODE_ENV` | `development` | 运行环境 |

### Docker（`docker-compose.yml`）

```bash
JWT_SECRET=你的强随机密钥 docker compose up -d --build
```

## API 文档

后端基址：`http://localhost:3001`（生产经 Nginx 同域 `/api` 代理）。

统一响应格式：

```jsonc
// 成功
{ "success": true, "data": { ... } }
// 失败
{ "success": false, "error": { "code": "CODE", "message": "错误信息", "details?" : [...] } }
```

### 认证 `/api/auth`

| 方法 | 路径 | 鉴权 | 说明 |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | 否 | `{ username, password }`，用户名 3-30 位字母数字下划线连字符，密码至少 6 位；成功返回 `{ user, token }` |
| POST | `/api/auth/login` | 否 | `{ username, password }`，返回 `{ user, token }` |
| GET | `/api/auth/me` | 是（Bearer） | 返回当前用户 `{ id, username }` |

### 页面 `/api/pages`（全部需要登录，请求头 `Authorization: Bearer <token>`）

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| POST | `/api/pages` | 创建页面。Body：`{ html_content, title?, slug? }`；slug 不填或冲突时自动生成/加随机后缀 |
| GET | `/api/pages` | 当前用户的页面列表 |
| GET | `/api/pages/:id` | 页面详情 |
| PUT | `/api/pages/:id` | 更新 `{ title?, slug?, html_content?, is_public? }` |
| DELETE | `/api/pages/:id` | 删除页面 |

### 公开页面 `/p/:slug`（无需登录）

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/p/:slug` | 返回页面渲染后的 HTML（`text/html`），并累加浏览量；页面不存在或未公开时返回 404 |
| GET | `/api/health` | 健康检查，返回 `{ status: "ok" }` |

### slug 规则

- 3–50 位，仅允许字母、数字、`-`、`_`
- 不指定时自动生成随机 slug
- 指定但已被占用时，自动追加随机后缀（如 `create-279c1d`）

## 数据存储

- 使用 SQLite（`better-sqlite3`），开启 WAL 模式与外键约束。
- 开发环境与 Docker 统一使用仓库根目录 `data/data.sqlite`，避免两套数据漂移（见 `.env.example` 注释）。
- 表结构：`users`、`pages`（含 `view_count` 浏览量、`is_public` 可见性）。首次启动自动建表。
- 数据库文件已被 `.gitignore` 忽略，请勿提交到仓库。

## 部署到生产

1. **HTTPS（强烈建议）**：PWA 安装要求安全上下文。本地 `localhost` 例外，但手机端通过域名访问时必须走 HTTPS，否则 `beforeinstallprompt` 不会触发、无法安装 App。可用 Caddy / Nginx + Let's Encrypt / 云厂商证书。
2. **JWT_SECRET**：通过环境变量设置强随机密钥。
3. **重新部署**：

   ```bash
   docker compose up -d --build
   ```

   如需打包镜像迁移到其他机器：

   ```bash
   docker save online-website-builder-backend:latest  -o online-website-builder-backend.tar
   docker save online-website-builder-frontend:latest -o online-website-builder-frontend.tar
   ```

4. **Nginx 已内置配置**（`frontend/nginx.conf`）：
   - 静态资源 + SPA 路由回退到 `index.html`
   - `/api/`、`/p/` 反向代理到后端
   - `manifest.webmanifest` 返回正确的 `application/manifest+json` MIME

## 常见问题（FAQ）

**访问 `/p/:slug` 返回 404？**
页面不存在或未公开。检查 slug 是否正确、页面是否已发布；如果是多环境部署（开发/Docker/生产），确认数据库已同步。

**打开发布链接却跳回首页？**
旧版 service worker 会把 `/p/*` 导航也兜底成 SPA 首页。已通过 `navigateFallbackDenylist` 修复，请确保部署的是最新前端，并在浏览器强刷（Ctrl/Cmd+Shift+R）更新 SW。

**手机端点"安装"只弹帮助弹窗？**
`beforeinstallprompt` 只在 HTTPS 安全上下文触发（本地 `localhost` 除外）。上线 HTTPS 后 Android Chrome 即可正常安装；iOS 仅支持"添加到主屏幕"，属于平台限制。

## 相关文档

- `RECHANGE.md` —— 前端商业化重设计规范（设计系统、页面实现、动效策略）
