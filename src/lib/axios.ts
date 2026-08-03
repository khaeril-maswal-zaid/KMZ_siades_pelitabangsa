import axios from "axios";
import { toApiError } from "@/lib/api-error";
import { auth } from "@/lib/auth";

const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");

if (!apiBaseUrl) {
  throw new Error("NEXT_PUBLIC_API_URL wajib dikonfigurasi.");
}

const api = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    Accept: "application/vnd.api+json, application/json",
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = auth.getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const apiError = toApiError(error);
    const requestUrl = error.config?.url ?? "";
    const isAuthenticationAttempt =
      requestUrl.endsWith("/auth/login") ||
      requestUrl.endsWith("/auth/register-user");

    if (apiError.status === 401 && !isAuthenticationAttempt) {
      auth.removeToken();
      auth.notifyUnauthorized();

      if (
        typeof window !== "undefined" &&
        window.location.pathname !== "/pendaftaran/login"
      ) {
        window.location.assign("/pendaftaran/login");
      }
    }

    return Promise.reject(apiError);
  },
);

export default api;
