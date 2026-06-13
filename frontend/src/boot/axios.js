import axios from "axios";
import { getToken } from "@/utils/token";

// Empty baseURL in dev → calls hit same origin and Vite proxies /api to Express.
// In production the backend serves the built frontend, so same origin works too.
export const backendUrl = import.meta.env.VITE_BACKEND_URL || "";

export const api = axios.create({
  baseURL: backendUrl,
  withCredentials: true,
});

// Attach Bearer token on every request.
api.interceptors.request.use((config) => {
  const token = getToken("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
