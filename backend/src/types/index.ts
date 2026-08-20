export interface User {
  id: number;
  username: string;
  password_hash: string;
  created_at: string;
}

export interface PublicUser {
  id: number;
  username: string;
  created_at: string;
}

export interface Page {
  id: number;
  slug: string;
  title: string | null;
  html_content: string;
  user_id: number;
  is_public: boolean;
  view_count: number;
  created_at: string;
  updated_at: string;
}

export interface PageListItem {
  id: number;
  slug: string;
  title: string | null;
  is_public: boolean;
  view_count: number;
  created_at: string;
  updated_at: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: unknown;
  };
}

export interface JwtPayload {
  userId: number;
  username: string;
}
