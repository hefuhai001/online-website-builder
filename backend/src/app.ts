import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import pageRoutes from "./routes/page.routes.js";
import publicRoutes from "./routes/public.routes.js";
import { errorHandler } from "./middleware/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));

// 健康检查
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// API 路由
app.use("/api/auth", authRoutes);
app.use("/api/pages", pageRoutes);
app.use("/p", publicRoutes);

// 404
app.use((_req, res) => {
  res.status(404).json({ success: false, error: { code: "NOT_FOUND", message: "接口不存在" } });
});

// 错误处理
app.use(errorHandler);

export default app;
