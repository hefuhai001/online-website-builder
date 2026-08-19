import { db } from "../config/database.js";
import type { Page, PageListItem } from "../types/index.js";

export function findPageBySlug(slug: string): Page | undefined {
  const stmt = db.prepare<[string], Page>(
    "SELECT * FROM pages WHERE slug = ?"
  );
  return stmt.get(slug);
}

export function findPageById(id: number): Page | undefined {
  const stmt = db.prepare<[number], Page>("SELECT * FROM pages WHERE id = ?");
  return stmt.get(id);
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
    Page
  >(
    `INSERT INTO pages (slug, title, html_content, user_id)
     VALUES (?, ?, ?, ?)
     RETURNING *`
  );
  const result = stmt.get(slug, title ?? null, htmlContent, userId);
  if (!result) {
    throw new Error("Failed to create page");
  }
  return result;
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

  const stmt = db.prepare<(string | number | null)[], Page>(
    `UPDATE pages SET ${fields.join(", ")} WHERE id = ? RETURNING *`
  );
  return stmt.get(...values);
}

export function deletePage(id: number): boolean {
  const stmt = db.prepare<[number], never>("DELETE FROM pages WHERE id = ?");
  const result = stmt.run(id);
  return result.changes > 0;
}

export function listPagesByUser(userId: number): PageListItem[] {
  const stmt = db.prepare<
    [number],
    PageListItem
  >(
    `SELECT id, slug, title, is_public, view_count, created_at, updated_at
     FROM pages
     WHERE user_id = ?
     ORDER BY updated_at DESC`
  );
  return stmt.all(userId);
}

export function incrementViewCount(slug: string): void {
  const stmt = db.prepare<[string], never>(
    "UPDATE pages SET view_count = view_count + 1 WHERE slug = ?"
  );
  stmt.run(slug);
}
