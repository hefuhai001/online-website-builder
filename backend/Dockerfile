# ---------- 构建阶段 ----------
FROM node:22-alpine AS builder
ARG NPM_REGISTRY=https://registry.npmmirror.com
WORKDIR /app

# 先安装依赖以利用 Docker 层缓存
COPY package.json ./
RUN npm install --no-audit --no-fund --registry=${NPM_REGISTRY}

COPY tsconfig.json ./
COPY src ./src

RUN npm run build
# 移除开发依赖，缩小运行镜像
RUN npm prune --omit=dev

# ---------- 运行阶段 ----------
FROM node:22-alpine AS runtime
WORKDIR /app

ENV NODE_ENV=production

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY package.json ./

EXPOSE 3001

CMD ["node", "dist/server.js"]
