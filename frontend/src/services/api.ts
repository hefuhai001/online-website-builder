import axios from "axios";
import { getToken, removeToken, removeStoredUser } from "../utils/token";

export const API_BASE_URL = "/api";
export const PUBLIC_BASE_URL = "/p";

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      removeToken();
      removeStoredUser();
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);
