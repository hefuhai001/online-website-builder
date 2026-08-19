import type { Request, Response, NextFunction } from "express";
import { errorResponse } from "../utils/response.js";

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  console.error("Error:", err);

  // 处理 better-sqlite3 的唯一约束错误
  if (err.message.includes("UNIQUE constraint failed")) {
    if (err.message.includes("users.username")) {
      res.status(409).json(errorResponse("DUPLICATE_USERNAME", "用户名已存在"));
      return;
    }
    if (err.message.includes("pages.slug")) {
      res.status(409).json(errorResponse("DUPLICATE_SLUG", "链接后缀已被占用，请更换"));
      return;
    }
  }

  res.status(500).json(errorResponse("INTERNAL_ERROR", "服务器内部错误"));
}
