# 在线 HTML 发布平台

## 1. 项目目标

构建一个在线 HTML 发布网站，用户注册/登录后可在浏览器中编写 HTML 代码，一键发布并生成可访问的公开链接（如 `/p/my-page`）。前后端采用模块化设计，便于后续扩展。

## 2. 技术栈（已确认）

| 层级 | 技术 |
|------|------|
| 前端框架 | React 18 + TypeScript |
| 构建工具 | Vite |
| UI 样式 | Tailwind CSS |
| HTML 编辑器 | `@uiw/react-codemirror`（CodeMirror 6 React 封装）|
| 路由 | `react-router-dom` |
| HTTP 请求 | `axios` |
| 后端框架 | Node.js + Express + TypeScript |
| 数据库 | SQLite（`better-sqlite3` 或 `sqlite3`）|
| 认证 | JWT（`jsonwebtoken`）+ `bcryptjs` 密码哈希 |
| 开发工具 | `tsx` / `ts-node-dev`、`concurrently` |

## 3. 目录结构（模块化设计）

```
online-website-builder/
├── backend/                          # 后端服务
│   ├── src/
│   │   ├── server.ts                 # 入口：启动 HTTP 服务
│   │   ├── app.ts                    # Express 应用实例 + 中间件挂载
│   │   ├── config/
│   │   │   ├── database.ts           # SQLite 连接配置
│   │   │   └── auth.ts               # JWT 密钥、过期时间等配置
│   │   ├── database/
│   │   │   ├── init.ts               # 数据库初始化、建表
│   │   │   └── migrations/           # 后续迁移脚本
│   │   ├── models/                   # 数据访问层（按表拆分）
│   │   │   ├── user.model.ts
│   │   │   └── page.model.ts
│   │   ├── controllers/              # 业务控制层
│   │   │   ├── auth.controller.ts
│   │   │   ├── page.controller.ts
│   │   │   └── public.controller.ts
│   │   ├── routes/                   # 路由层
│   │   │   ├── auth.routes.ts
│   │   │   ├── page.routes.ts
│   │   │   └── public.routes.ts
│   │   ├── middleware/
│   │   │   ├── auth.middleware.ts    # JWT 鉴权
│   │   │   ├── error.middleware.ts   # 统一错误处理
│   │   │   └── validate.middleware.ts# 请求参数校验
│   │   ├── types/
│   │   │   └── index.ts              # 共享类型定义
│   │   └── utils/
│   │       ├── slug.ts               # slug 生成与校验
│   │       └── response.ts           # 统一响应格式
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env
│   └── .env.example
├── frontend/                         # 前端应用
│   ├── src/
│   │   ├── main.tsx                  # React 渲染入口
│   │   ├── App.tsx                   # 路由配置
│   │   ├── pages/                    # 页面组件
│   │   │   ├── Home.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   ├── Editor.tsx            # HTML 编辑器 + 发布
│   │   │   ├── Dashboard.tsx         # 我的页面列表
│   │   │   └── ViewPage.tsx          # 公开访问页（iframe 渲染）
│   │   ├── components/               # 可复用组件
│   │   │   ├── Header.tsx
│   │   │   ├── HtmlEditor.tsx        # 基于 CodeMirror 的编辑器
│   │   │   ├── ProtectedRoute.tsx    # 受保护路由
│   │   │   └── PublicPreview.tsx     # HTML 预览/渲染
│   │   ├── services/                 # API 请求层
│   │   │   ├── api.ts                # axios 实例 + 拦截器
│   │   │   ├── auth.service.ts
│   │   │   └── page.service.ts
│   │   ├── hooks/
│   │   │   └── useAuth.ts            # 全局认证状态 hook
│   │   ├── types/
│   │   │   └── index.ts              # 前端类型定义
│   │   └── utils/
│   │       └── token.ts              # localStorage token 操作
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   └── postcss.config.js
├── package.json                      # 根项目 scripts（dev 同时启动前后端）
├── .gitignore
└── README.md
```

## 4. 数据库设计（SQLite）

### users 表
| 字段 | 类型 | 说明 |
|------|------|------|
| id | INTEGER PRIMARY KEY AUTOINCREMENT | 用户 ID |
| username | TEXT UNIQUE NOT NULL | 用户名 |
| password_hash | TEXT NOT NULL | bcrypt 密码哈希 |
| created_at | DATETIME DEFAULT CURRENT_TIMESTAMP | 创建时间 |

### pages 表
| 字段 | 类型 | 说明 |
|------|------|------|
| id | INTEGER PRIMARY KEY AUTOINCREMENT | 页面 ID |
| slug | TEXT UNIQUE NOT NULL | 公开链接后缀 |
| title | TEXT | 页面标题 |
| html_content | TEXT NOT NULL | 完整 HTML 代码 |
| user_id | INTEGER NOT NULL | 所属用户（外键） |
| is_public | INTEGER DEFAULT 1 | 是否公开 |
| view_count | INTEGER DEFAULT 0 | 访问次数 |
| created_at | DATETIME DEFAULT CURRENT_TIMESTAMP | 创建时间 |
| updated_at | DATETIME DEFAULT CURRENT_TIMESTAMP | 更新时间 |

## 5. API 设计

### 认证模块（`/api/auth`）
| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/api/auth/register` | 注册（username, password） |
| POST | `/api/auth/login` | 登录，返回 JWT |
| GET | `/api/auth/me` | 获取当前用户信息（需登录） |

### 页面管理模块（`/api/pages`，需登录）
| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/api/pages` | 创建/发布页面（title, slug, html_content） |
| GET | `/api/pages` | 获取当前用户页面列表 |
| GET | `/api/pages/:id` | 获取单个页面详情 |
| PUT | `/api/pages/:id` | 更新页面 |
| DELETE | `/api/pages/:id` | 删除页面 |

### 公开访问模块
| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/p/:slug` | 直接返回 HTML 内容（`Content-Type: text/html`） |

## 6. 关键业务规则

1. **slug 规则**：仅允许字母、数字、连字符、下划线；长度 3-50；唯一；若用户不填写则自动生成随机字符串。
2. **认证**：登录后前端将 JWT 存入 `localStorage`，请求头携带 `Authorization: Bearer <token>`。
3. **HTML 渲染**：公开访问 `/p/:slug` 直接输出原始 HTML，前端预览使用 `srcdoc` 或 Blob URL 在 iframe 中安全渲染。
4. **模块化原则**：路由/控制器/模型/服务分层，避免逻辑耦合；前后端均按功能模块拆分到独立目录。

## 7. 实现步骤

1. **项目初始化**
   - 创建根 `package.json`，配置 `dev` 脚本用 `concurrently` 同时启动前后端。
   - 配置 `.gitignore`。

2. **后端搭建**
   - 初始化 `backend/package.json`，安装 Express、TypeScript、SQLite、JWT、bcryptjs、CORS 等依赖。
   - 配置 `tsconfig.json`、环境变量 `.env`。
   - 搭建 `server.ts → app.ts → routes → controllers → models → database` 的分层骨架。

---

## 赞助 / Donate

如果这个项目对你有帮助，欢迎请我喝杯奶茶 ☕

![捐赠二维码](frontend/public/donation-qr.jpg)

   