import { z } from "zod";
import type { Request, Response } from "express";
import {
  createPage,
  deletePage,
  findPageById,
  listPagesByUser,
  slugExists,
  updatePage,
} from "../models/page.model.js";
import { errorResponse, successResponse } from "../utils/response.js";
import { isValidSlug, generateUniqueSlug, normalizeSlug } from "../utils/slug.js";

const createPageSchema = z.object({
  title: z.string().max(200, "标题最多 200 个字符").optional(),
  slug: z
    .string()
    .max(50, "链接后缀最多 50 个字符")
    .optional(),
  html_content: z.string().min(1, "HTML 内容不能为空"),
});

const updatePageSchema = z.object({
  title: z.string().max(200).optional(),
  slug: z.string().max(50).optional(),
  html_content: z.string().optional(),
  is_public: z.boolean().optional(),
});

const pageParamsSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export function createPageHandler(req: Request, res: Response): void {
  if (!req.user) {
    res.status(401).json(errorResponse("UNAUTHORIZED", "请先登录"));
    return;
  }

  const parseResult = createPageSchema.safeParse(req.body);
  if (!parseResult.success) {
    res
      .status(400)
      .json(errorResponse("VALIDATION_ERROR", "请求参数错误", parseResult.error.errors));
    return;
  }

  const { title, slug: preferredSlug, html_content } = parseResult.data;

  const slug = generateUniqueSlug(slugExists, preferredSlug);

  try {
    const page = createPage(slug, title, html_content, req.user.id);
    res.status(201).json(successResponse(page));
  } catch (err) {
    throw err;
  }
}

export function listPagesHandler(req: Request, res: Response): void {
  if (!req.user) {
    res.status(401).json(errorResponse("UNAUTHORIZED", "请先登录"));
    return;
  }

  const pages = listPagesByUser(req.user.id);
  res.json(successResponse(pages));
}

export function getPageHandler(req: Request, res: Response): void {
  if (!req.user) {
    res.status(401).json(errorResponse("UNAUTHORIZED", "请先登录"));
    return;
  }

  const parseResult = pageParamsSchema.safeParse(req.params);
  if (!parseResult.success) {
    res.status(400).json(errorResponse("VALIDATION_ERROR", "页面 ID 无效"));
    return;
  }

  const { id } = parseResult.data;
  const page = findPageById(id);

  if (!page || page.user_id !== req.user.id) {
    res.status(404).json(errorResponse("PAGE_NOT_FOUND", "页面不存在"));
    return;
  }

  res.json(successResponse(page));
}

export function updatePageHandler(req: Request, res: Response): void {
  if (!req.user) {
    res.status(401).json(errorResponse("UNAUTHORIZED", "请先登录"));
    return;
  }

  const paramsResult = pageParamsSchema.safeParse(req.params);
  const bodyResult = updatePageSchema.safeParse(req.body);

  if (!paramsResult.success) {
    res.status(400).json(errorResponse("VALIDATION_ERROR", "页面 ID 无效"));
    return;
  }

  if (!bodyResult.success) {
    res
      .status(400)
      .json(errorResponse("VALIDATION_ERROR", "请求参数错误", bodyResult.error.errors));
    return;
  }

  const { id } = paramsResult.data;
  const page = findPageById(id);

  if (!page || page.user_id !== req.user.id) {
    res.status(404).json(errorResponse("PAGE_NOT_FOUND", "页面不存在"));
    return;
  }

  const updates = bodyResult.data;
  const updateFields: Parameters<typeof updatePage>[1] = {};

  if (updates.title !== undefined) {
    updateFields.title = updates.title;
  }
  if (updates.html_content !== undefined) {
    updateFields.html_content = updates.html_content;
  }
  if (updates.is_public !== undefined) {
    updateFields.is_public = updates.is_public ? 1 : 0;
  }
  if (updates.slug !== undefined) {
    const normalized = normalizeSlug(updates.slug);
    if (!isValidSlug(normalized)) {
      res.status(400).json(errorResponse("VALIDATION_ERROR", "链接后缀格式无效"));
      return;
    }
    if (normalized !== page.slug && slugExists(normalized)) {
      res.status(409).json(errorResponse("DUPLICATE_SLUG", "链接后缀已被占用"));
      return;
    }
    updateFields.slug = normalized;
  }

  const updated = updatePage(id, updateFields);
  if (!updated) {
    res.status(500).json(errorResponse("INTERNAL_ERROR", "更新失败"));
    return;
  }

  res.json(successResponse(updated));
}

export function deletePageHandler(req: Request, res: Response): void {
  if (!req.user) {
    res.status(401).json(errorResponse("UNAUTHORIZED", "请先登录"));
    return;
  }

  const parseResult = pageParamsSchema.safeParse(req.params);
  if (!parseResult.success) {
    res.status(400).json(errorResponse("VALIDATION_ERROR", "页面 ID 无效"));
    return;
  }

  const { id } = parseResult.data;
  const page = findPageById(id);

  if (!page || page.user_id !== req.user.id) {
    res.status(404).json(errorResponse("PAGE_NOT_FOUND", "页面不存在"));
    return;
  }

  const success = deletePage(id);
  if (!success) {
    res.status(500).json(errorResponse("INTERNAL_ERROR", "删除失败"));
    return;
  }

  res.json(successResponse({ deleted: true }));
}
