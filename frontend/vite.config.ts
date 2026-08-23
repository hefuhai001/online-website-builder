import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
import path from "node:path";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      // 将 favicon 等静态资源一并预缓存，保证离线时完整可安装
      includeAssets: ["favicon.svg", "icons.svg"],
      workbox: {
        // 这些路径不能被 SPA 兜底到 index.html，必须直接走网络：
        // /p/* 由后端返回真实 HTML，/api/* 是接口请求
        navigateFallbackDenylist: [/^\/p\//, /^\/api\//],
      },
      manifest: {
        id: "/",
        name: "Pageburst — 在线发布 HTML 页面",
        short_name: "Pageburst",
        description: "在线编写并发布 HTML 页面，一键生成可访问链接。",
        lang: "zh-CN",
        theme_color: "#FAFAFA",
        background_color: "#FAFAFA",
        display: "standalone",
        start_url: "/",
        scope: "/",
        icons: [
          {
            src: "/icons/icon-192x192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/icons/icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/icons/icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
      // 开发环境下也注册 service worker，否则 beforeinstallprompt 永远不触发，
      // 点击“安装”只会弹出帮助弹窗而无法真正安装
      devOptions: {
        enabled: true,
      },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  server: {
    port: 5174,
    proxy: {
      "/api": {
        target: "http://localhost:3001",
        changeOrigin: true,
      },
      "/p": {
        target: "http://localhost:3001",
        changeOrigin: true,
      },
    },
  },
  build: {
    rolldownOptions: {
      output: {
        // Rolldown 手动分包：将 node_modules 依赖按功能拆分，
        // 避免所有依赖打成一个 1.16MB 的大包，提升缓存命中率与首屏加载
        codeSplitting: {
          groups: [
            {
              name: "react-vendor",
              test: /[\\/]node_modules[\\/](react|react-dom|react-router|react-router-dom|@remix-run|scheduler)[\\/]/,
              priority: 20,
            },
            {
              name: "editor-vendor",
              test: /[\\/]node_modules[\\/](@codemirror|@uiw|codemirror|@lezer|style-mod|w3c-keyname|crelt)[\\/]/,
              priority: 10,
            },
            {
              name: "radix-ui",
              test: /[\\/]node_modules[\\/]@radix-ui[\\/]/,
              priority: 10,
            },
            {
              name: "animation",
              test: /[\\/]node_modules[\\/](framer-motion|motion)[\\/]/,
              priority: 8,
            },
            {
              name: "icons",
              test: /[\\/]node_modules[\\/]lucide-react[\\/]/,
              priority: 5,
            },
            {
              // 兜底：其余 node_modules 依赖统一进 vendor 分包
              name: "vendor",
              test: /[\\/]node_modules[\\/]/,
              priority: 1,
            },
          ],
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },
});
