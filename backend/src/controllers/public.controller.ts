import type { Request, Response } from "express";
import { findPageBySlug, incrementViewCount } from "../models/page.model.js";

export function publicPageHandler(req: Request, res: Response): void {
  const slug = req.params.slug;
  const page = findPageBySlug(slug);

  if (!page || !page.is_public) {
    res.status(404).send("<h1>404 Not Found</h1><p>页面不存在或未公开</p>");
    return;
  }

  incrementViewCount(slug);

  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.send(page.html_content);
}
