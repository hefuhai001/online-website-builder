# PWA 安装按钮设计文档

## 目标

在 Pageburst 前端增加 PWA 能力，并在页面顶部导航栏提供“安装应用”按钮。用户点击后可直接将应用添加到桌面/主屏；在不支持安装的浏览器中，通过 Dialog 给出降级说明。

## 背景

当前前端为 Vite + React 单页应用，无 Service Worker、无 Web App Manifest，也未处理 `beforeinstallprompt` 事件。实现 PWA 安装按钮需要补齐 Manifest、Service Worker、安装提示 Hook 与 UI 组件。

## 设计决策

- **构建方案**：使用 `vite-plugin-pwa`（方案 B）。该插件可自动生成 Manifest、Workbox Service Worker 及图标资源，功能完整，后续离线缓存、应用更新也较容易扩展。
- **按钮位置**：Header 右侧，与登录/注册按钮并列；移动端同时放入 `MobileNav`。
- **按钮样式**：与现有 `NavLink` 风格一致，使用 `Download` 图标 + “安装”文字，hover 态统一。
- **显示行为**：始终显示。可安装时点击触发原生安装弹窗；已安装或不支持时点击打开说明 Dialog。
- **降级说明**：按平台区分——
  - Android Chrome：点击地址栏“添加到主屏幕”/菜单安装。
  - iOS Safari：点击分享按钮 → “添加到主屏幕”。
  - 桌面 Chrome/Edge：地址栏右侧安装图标。
  - 其他浏览器：给出通用说明。

## 架构

```
frontend/
├── vite.config.ts          # 注册 VitePWA 插件
├── index.html                # 插件自动注入 manifest / theme-color
├── public/
│   └── icons/                # 192x192、512x512 图标
├── src/
│   ├── components/
│   │   ├── Header.tsx        # 接入 InstallButton
│   │   ├── MobileNav.tsx     # 接入 InstallButton（可选）
│   │   └── InstallButton.tsx # 安装按钮 UI
│   └── hooks/
│       └── useInstallPrompt.ts # 安装提示逻辑
```

## 详细设计

### 1. vite-plugin-pwa 配置

在 `vite.config.ts` 中注册 `VitePWA`：

```ts
VitePWA({
  registerType: 'autoUpdate',
  manifest: {
    name: 'Pageburst — 在线发布 HTML 页面',
    short_name: 'Pageburst',
    description: '在线编写并发布 HTML 页面，一键生成可访问链接。',
    theme_color: '#ffffff',
    background_color: '#ffffff',
    display: 'standalone',
    start_url: '/',
    scope: '/',
    icons: [
      { src: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
    ],
  },
})
```

### 2. useInstallPrompt Hook

封装 `BeforeInstallPromptEvent`：

- 在 `useEffect` 中监听 `beforeinstallprompt` 并保存 `deferredPrompt`。
- 监听 `appinstalled` 将安装状态置为 `true`。
- 提供 `promptInstall()` 方法：
  - 如果 `deferredPrompt` 存在，调用 `prompt()`。
  - 否则打开说明 Dialog（由调用方控制）。
- SSR-safe，所有 `window` 访问均在 effect 中。

### 3. InstallButton 组件

- Props：无（所有状态通过 Hook 获取）。
- UI：按钮始终显示，使用 Lucide `Download` 图标 + “安装”。
- 点击：
  - 若浏览器可安装 → 调用原生安装弹窗。
  - 否则 → 打开 `InstallHelpDialog`。

### 4. InstallHelpDialog 组件

- 复用现有 `Dialog` 组件。
- 根据用户代理（`navigator.userAgent` / `navigator.platform`）判断平台：
  - iOS：显示 Safari 分享 → 添加到主屏幕步骤。
  - Android：显示 Chrome 菜单 → 添加到主屏幕步骤。
  - 桌面 Chromium：显示地址栏安装图标说明。
  - 其他：显示通用说明。

### 5. Header 与 MobileNav 接入

- Header 右侧按钮区新增 `<InstallButton />`（桌面端显示）。
- MobileNav 的抽屉菜单中新增同样的安装入口，确保移动端可访问。

## 兼容性

- Chrome/Edge（桌面与 Android）：完全支持原生安装。
- iOS Safari：不支持 `beforeinstallprompt`，通过 Dialog 说明手动添加。
- Firefox：桌面/移动端均不支持安装事件，通过 Dialog 说明。
- 已安装或隐身模式：通过 `appinstalled` 与 `display-mode: standalone` 检测，给出已安装提示或通用说明。

## 验收标准

- [ ] 构建产物包含 `manifest.webmanifest` 与 Service Worker。
- [ ] Lighthouse PWA 检测通过（manifest + icons + SW 注册）。
- [ ] Header 出现“安装”按钮，与导航风格一致。
- [ ] 在支持安装的 Chrome 中点击按钮弹出原生安装提示。
- [ ] 在不支持安装的浏览器中点击按钮弹出 Dialog 说明。
- [ ] 移动端导航（MobileNav）也能看到安装入口。

## 后续可扩展

- 增加离线缓存策略、推送通知、应用内更新提示。
- 根据主题动态设置 `theme_color`。
- 在 Dashboard/Editor 内提供更显眼的安装提示 Banner。
