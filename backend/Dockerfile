# ---------- 构建阶段 ----------
FROM node:22 AS builder
WORKDIR /app

# better-sqlite3 为原生模块：预编译二进制缺失时需编译工具兜底
RUN apt-get update \
  && apt-get install -y --no-install-recommends python3 make g++ \
  && rm -rf /var/lib/apt/lists/*

# 先安装依赖以利用 Docker 层缓存
COPY package.json ./
RUN npm install --no-audit --no-fund --registry=https://registry.npmmirror.com

COPY tsconfig.json ./
COPY src ./src

RUN npm run build
# 移除开发依赖，缩小运行镜像
RUN npm prune --omit=dev

# ---------- 运行阶段 ----------
FROM node:22.19.0 AS runtime
WORKDIR /app

ENV NODE_ENV=production

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY package.json ./

EXPOSE 3001

CMD ["node", "dist/server.js"]
