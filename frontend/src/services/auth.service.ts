import { api } from "./api";
import type { ApiResponse, User } from "../types/index";

interface AuthResult {
  user: User;
  token: string;
}

export async function register(
  username: string,
  password: string
): Promise<AuthResult> {
  const response = await api.post<ApiResponse<AuthResult>>("/auth/register", {
    username,
    password,
  });
  return response.data.data!;
}

export async function login(
  username: string,
  password: string
): Promise<AuthResult> {
  const response = await api.post<ApiResponse<AuthResult>>("/auth/login", {
    username,
    password,
  });
  return response.data.data!;
}

export async function fetchMe(): Promise<User> {
  const response = await api.get<ApiResponse<User>>("/auth/me");
  return response.data.data!;
}
