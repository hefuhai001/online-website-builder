import { db } from "../config/database.js";
import type { Page, PageListItem } from "../types/index.js";

/** 数据库原始行：is_public 以 0/1 整数存储 */
type PageRow = Omit<Page, "is_public"> & { is_public: number };
type PageListItemRow = Omit<PageListItem, "is_public"> & { is_public: number };

/** 将数据库行映射为 API 层类型：is_public 统一转换为布尔值 */
function toPage(row: PageRow): Page {
  return { ...row, is_public: row.is_public === 1 };
}

function toPageListItem(row: PageListItemRow): PageListItem {
  return { ...row, is_public: row.is_public === 1 };
}

export function findPageBySlug(slug: string): Page | undefined {
  const stmt = db.prepare<[string], PageRow>(
    "SELECT * FROM pages WHERE slug = ?"
  );
  const row = stmt.get(slug);
  return row ? toPage(row) : undefined;
}

export function findPageById(id: number): Page | undefined {
  const stmt = db.prepare<[number], PageRow>("SELECT * FROM pages WHERE id = ?");
  const row = stmt.get(id);
  return row ? toPage(row) : undefined;
}

export function slugExists(slug: string): boolean {
  const stmt = db.prepare<[string], { count: number }>(
    "SELECT COUNT(*) as count FROM pages WHERE slug = ?"
  );
  const result = stmt.get(slug);
  return (result?.count ?? 0) > 0;
}

export function createPage(
  slug: string,
  title: string | undefined,
  htmlContent: string,
  userId: number
): Page {
  const stmt = db.prepare<
    [string, string | null, string, number],
    PageRow
  >(
    `INSERT INTO pages (slug, title, html_content, user_id)
     VALUES (?, ?, ?, ?)
     RETURNING *`
  );
  const row = stmt.get(slug, title ?? null, htmlContent, userId);
  if (!row) {
    throw new Error("Failed to create page");
  }
  return toPage(row);
}

export function updatePage(
  id: number,
  updates: {
    slug?: string;
    title?: string | null;
    html_content?: string;
    is_public?: number;
  }
): Page | undefined {
  const fields: string[] = [];
  const values: (string | number | null)[] = [];

  if (updates.slug !== undefined) {
    fields.push("slug = ?");
    values.push(updates.slug);
  }
  if (updates.title !== undefined) {
    fields.push("title = ?");
    values.push(updates.title);
  }
  if (updates.html_content !== undefined) {
    fields.push("html_content = ?");
    values.push(updates.html_content);
  }
  if (updates.is_public !== undefined) {
    fields.push("is_public = ?");
    values.push(updates.is_public);
  }

  if (fields.length === 0) {
    return findPageById(id);
  }

  fields.push("updated_at = CURRENT_TIMESTAMP");
  values.push(id);

  const stmt = db.prepare<(string | number | null)[], PageRow>(
    `UPDATE pages SET ${fields.join(", ")} WHERE id = ? RETURNING *`
  );
  const row = stmt.get(...values);
  return row ? toPage(row) : undefined;
}

export function deletePage(id: number): boolean {
  const stmt = db.prepare<[number], never>("DELETE FROM pages WHERE id = ?");
  const result = stmt.run(id);
  return result.changes > 0;
}

export function listPagesByUser(userId: number): PageListItem[] {
  const stmt = db.prepare<
    [number],
    PageListItemRow
  >(
    `SELECT id, slug, title, is_public, view_count, created_at, updated_at
     FROM pages
     WHERE user_id = ?
     ORDER BY updated_at DESC`
  );
  return stmt.all(userId).map(toPageListItem);
}

export function incrementViewCount(slug: string): void {
  const stmt = db.prepare<[string], never>(
    "UPDATE pages SET view_count = view_count + 1 WHERE slug = ?"
  );
  stmt.run(slug);
}
