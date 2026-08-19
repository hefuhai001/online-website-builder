import { v4 as uuidv4 } from "uuid";

const SLUG_REGEX = /^[a-zA-Z0-9_-]+$/;
const MAX_ATTEMPTS = 5;

export function isValidSlug(slug: string): boolean {
  return slug.length >= 3 && slug.length <= 50 && SLUG_REGEX.test(slug);
}

export function generateRandomSlug(): string {
  // 移除 uuid 中的连字符，取前 12 个字符
  return uuidv4().replace(/-/g, "").slice(0, 12);
}

export function normalizeSlug(slug: string): string {
  return slug.trim().toLowerCase().replace(/\s+/g, "-");
}

export function resolveSlug(
  preferredSlug?: string,
  generator?: () => string
): string {
  if (preferredSlug) {
    const normalized = normalizeSlug(preferredSlug);
    if (isValidSlug(normalized)) {
      return normalized;
    }
  }
  return generator ? generator() : generateRandomSlug();
}

export function generateUniqueSlug(
  exists: (slug: string) => boolean,
  preferredSlug?: string
): string {
  let slug = resolveSlug(preferredSlug);

  if (!exists(slug)) {
    return slug;
  }

  if (preferredSlug) {
    // 如果用户自定义 slug 已存在，尝试加随机后缀
    for (let i = 0; i < MAX_ATTEMPTS; i++) {
      const candidate = `${slug}-${generateRandomSlug().slice(0, 6)}`;
      if (!exists(candidate)) {
        return candidate;
      }
    }
  }

  // 兜底：直接生成新的随机 slug
  for (let i = 0; i < MAX_ATTEMPTS; i++) {
    const candidate = generateRandomSlug();
    if (!exists(candidate)) {
      return candidate;
    }
  }

  throw new Error("Unable to generate unique slug");
}
