import { api, PUBLIC_BASE_URL } from "./api";
import type { ApiResponse, Page, PageListItem } from "../types/index";

interface CreatePageInput {
  title?: string;
  slug?: string;
  html_content: string;
}

interface UpdatePageInput {
  title?: string;
  slug?: string;
  html_content?: string;
  is_public?: boolean;
}

export async function createPage(input: CreatePageInput): Promise<Page> {
  const response = await api.post<ApiResponse<Page>>("/pages", input);
  return response.data.data!;
}

export async function listPages(): Promise<PageListItem[]> {
  const response = await api.get<ApiResponse<PageListItem[]>>("/pages");
  return response.data.data!;
}

export async function getPage(id: number): Promise<Page> {
  const response = await api.get<ApiResponse<Page>>(`/pages/${id}`);
  return response.data.data!;
}

export async function updatePage(
  id: number,
  input: UpdatePageInput
): Promise<Page> {
  const response = await api.put<ApiResponse<Page>>(`/pages/${id}`, input);
  return response.data.data!;
}

export async function deletePage(id: number): Promise<void> {
  await api.delete<ApiResponse<{ deleted: boolean }>>(`/pages/${id}`);
}

export function getPublicUrl(slug: string): string {
  return `${PUBLIC_BASE_URL}/${slug}`;
}
