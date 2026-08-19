import jwt from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";
import { JWT_SECRET } from "../config/auth.js";
import { findUserById } from "../models/user.model.js";
import { errorResponse } from "../utils/response.js";
import type { JwtPayload } from "../types/index.js";

// 扩展 Express Request 类型以包含用户信息
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: number;
        username: string;
      };
    }
  }
}

export async function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) {
      res.status(401).json(errorResponse("UNAUTHORIZED", "请先登录"));
      return;
    }

    const token = authHeader.slice(7);
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;

    const user = findUserById(decoded.userId);
    if (!user) {
      res.status(401).json(errorResponse("UNAUTHORIZED", "用户不存在"));
      return;
    }

    req.user = {
      id: user.id,
      username: user.username,
    };

    next();
  } catch (error) {
    res.status(401).json(errorResponse("UNAUTHORIZED", "登录已过期，请重新登录"));
  }
}
