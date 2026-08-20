# ---------- 构建阶段 ----------
FROM node:22 AS builder
WORKDIR /app

COPY package.json ./
RUN npm install --no-audit --no-fund --registry=https://registry.npmmirror.com

# 构建配置与源码
COPY index.html vite.config.ts tsconfig.json tsconfig.app.json tsconfig.node.json \
     postcss.config.js tailwind.config.js ./
COPY public ./public
COPY src ./src

RUN npm run build

# ---------- 运行阶段（Nginx 托管静态资源并反向代理 API）----------
FROM nginx:1.30-alpine

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
