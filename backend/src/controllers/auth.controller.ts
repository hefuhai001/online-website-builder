import jwt from "jsonwebtoken";
import { z } from "zod";
import type { Request, Response } from "express";
import { JWT_EXPIRES_IN, JWT_SECRET } from "../config/auth.js";
import {
  createUser,
  findUserByUsername,
  toPublicUser,
  verifyPassword,
} from "../models/user.model.js";
import { errorResponse, successResponse } from "../utils/response.js";

const registerSchema = z.object({
  username: z
    .string()
    .min(3, "用户名至少 3 个字符")
    .max(30, "用户名最多 30 个字符")
    .regex(
      /^[a-zA-Z0-9_-]+$/,
      "用户名只能包含字母、数字、下划线和连字符"
    ),
  password: z.string().min(6, "密码至少 6 个字符"),
});

const loginSchema = z.object({
  username: z.string().min(1, "请输入用户名"),
  password: z.string().min(1, "请输入密码"),
});

export function register(req: Request, res: Response): void {
  const parseResult = registerSchema.safeParse(req.body);
  if (!parseResult.success) {
    res
      .status(400)
      .json(errorResponse("VALIDATION_ERROR", "请求参数错误", parseResult.error.errors));
    return;
  }

  const { username, password } = parseResult.data;

  try {
    const user = createUser(username, password);
    const token = jwt.sign(
      { userId: user.id, username: user.username },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    res.status(201).json(
      successResponse({
        user,
        token,
      })
    );
  } catch (err) {
    throw err;
  }
}

export function login(req: Request, res: Response): void {
  const parseResult = loginSchema.safeParse(req.body);
  if (!parseResult.success) {
    res
      .status(400)
      .json(errorResponse("VALIDATION_ERROR", "请求参数错误", parseResult.error.errors));
    return;
  }

  const { username, password } = parseResult.data;

  const user = findUserByUsername(username);
  if (!user || !verifyPassword(password, user.password_hash)) {
    res.status(401).json(errorResponse("INVALID_CREDENTIALS", "用户名或密码错误"));
    return;
  }

  const token = jwt.sign(
    { userId: user.id, username: user.username },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );

  res.json(
    successResponse({
      user: toPublicUser(user),
      token,
    })
  );
}

export function me(req: Request, res: Response): void {
  if (!req.user) {
    res.status(401).json(errorResponse("UNAUTHORIZED", "请先登录"));
    return;
  }

  res.json(successResponse({ id: req.user.id, username: req.user.username }));
}
