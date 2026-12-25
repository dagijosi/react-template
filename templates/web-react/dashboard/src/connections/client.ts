import { apiClient, type ApiRequestOptions } from "@/utils/apiClient";

export const client = {
  get: <T>(url: string, options?: Omit<ApiRequestOptions, "method" | "body">) =>
    apiClient<T>(url, { ...options, method: "GET" }),

  post: <T>(url: string, body?: unknown, options?: Omit<ApiRequestOptions, "method" | "body">) =>
    apiClient<T>(url, { ...options, method: "POST", body }),

  put: <T>(url: string, body?: unknown, options?: Omit<ApiRequestOptions, "method" | "body">) =>
    apiClient<T>(url, { ...options, method: "PUT", body }),

  patch: <T>(url: string, body?: unknown, options?: Omit<ApiRequestOptions, "method" | "body">) =>
    apiClient<T>(url, { ...options, method: "PATCH", body }),

  delete: <T>(url: string, options?: Omit<ApiRequestOptions, "method" | "body">) =>
    apiClient<T>(url, { ...options, method: "DELETE" }),

  head: <T>(url: string, options?: Omit<ApiRequestOptions, "method" | "body">) =>
    apiClient<T>(url, { ...options, method: "HEAD" }),

  raw: <T>(url: string, options?: ApiRequestOptions) => apiClient<T>(url, options),
};
