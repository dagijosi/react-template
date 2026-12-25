import { siteConfig } from "@/config/site";
import { useAuthStore } from "@/store/authStore";
import { CustomError } from "@/utils/error";
import {
  getAccessToken,
  getActiveBranchId,
  getActiveOrgId,
  getRefreshToken,
  setTokens,
} from "@/utils/token";

export type ResponseType = "json" | "blob" | "text";

export interface ApiRequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  params?: Record<string, string | number | boolean | null | undefined>;
  responseType?: ResponseType;
  skipAuth?: boolean;
  skipContextHeaders?: boolean;
  /** Internal flag to prevent infinite retry loops after 401 refresh. */
  _isRetry?: boolean;
}

function buildUrl(endpoint: string, params?: ApiRequestOptions["params"]): string {
  const base = endpoint.startsWith("http")
    ? endpoint
    : `${siteConfig.apiBaseUrl.replace(/\/$/, "")}/${endpoint.replace(/^\//, "")}`;

  if (!params) return base;

  const searchParams = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== "") {
      searchParams.append(key, String(value));
    }
  }

  const query = searchParams.toString();
  if (!query) return base;
  return base.includes("?") ? `${base}&${query}` : `${base}?${query}`;
}

function extractErrorMessage(payload: unknown, fallback: string): string {
  if (!payload || typeof payload !== "object") return fallback;

  const obj = payload as { message?: unknown; errors?: unknown };

  // 1. { message: "..." }
  if (typeof obj.message === "string" && obj.message.trim()) {
    return obj.message;
  }

  const errors = obj.errors;
  if (errors) {
    // 2. { errors: ["..."] }
    if (Array.isArray(errors) && typeof errors[0] === "string") {
      return errors[0];
    }

    if (typeof errors === "object" && !Array.isArray(errors)) {
      const record = errors as Record<string, unknown>;

      // 3. { errors: { message: ["..."] } }
      if (Array.isArray(record.message) && typeof record.message[0] === "string") {
        return record.message[0];
      }

      // 4. { errors: { field: ["..."] } }
      for (const value of Object.values(record)) {
        if (Array.isArray(value) && typeof value[0] === "string") {
          return value[0];
        }
        if (typeof value === "string" && value.trim()) {
          return value;
        }
      }
    }
  }

  return fallback;
}

// Single in-flight refresh promise to deduplicate concurrent 401 responses
let refreshInFlight: Promise<boolean> | null = null;

async function refreshAccessToken(): Promise<boolean> {
  if (refreshInFlight) return refreshInFlight;

  refreshInFlight = (async () => {
    const refreshToken = getRefreshToken();
    if (!refreshToken) return false;

    try {
      const response = await fetch(buildUrl("/auth/refresh"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken }),
      });

      if (!response.ok) return false;

      const data = (await response.json()) as {
        accessToken?: string;
        refreshToken?: string;
      };

      if (!data.accessToken) return false;
      setTokens(data.accessToken, data.refreshToken);
      return true;
    } catch {
      return false;
    } finally {
      refreshInFlight = null;
    }
  })();

  return refreshInFlight;
}

async function parseResponse<T>(response: Response, responseType: ResponseType): Promise<T> {
  if (response.status === 204) return undefined as T;
  if (responseType === "blob") return (await response.blob()) as T;
  if (responseType === "text") return (await response.text()) as T;

  const text = await response.text();
  if (!text) return undefined as T;
  return JSON.parse(text) as T;
}

export async function apiClient<T>(
  endpoint: string,
  options: ApiRequestOptions = {}
): Promise<T> {
  const {
    body,
    params,
    headers,
    responseType = "json",
    skipAuth = false,
    skipContextHeaders = false,
    _isRetry = false,
    ...rest
  } = options;

  const finalUrl = buildUrl(endpoint, params);
  const requestHeaders = new Headers(headers);
  const isFormData = body instanceof FormData;

  if (!isFormData && body !== undefined && !requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json");
  }

  if (!skipAuth) {
    const token = getAccessToken();
    if (token) requestHeaders.set("Authorization", `Bearer ${token}`);
  }

  if (!skipContextHeaders) {
    const orgId = getActiveOrgId();
    const branchId = getActiveBranchId();
    if (orgId) requestHeaders.set("X-Organization-Id", orgId);
    if (branchId) requestHeaders.set("X-Branch-Id", branchId);
  }

  const response = await fetch(finalUrl, {
    ...rest,
    headers: requestHeaders,
    body:
      body === undefined
        ? undefined
        : isFormData
          ? body
          : JSON.stringify(body),
  });

  // Global 401 token refresh with single retry preserving full finalUrl (incl. query params)
  if (response.status === 401 && !skipAuth && !_isRetry) {
    const refreshed = await refreshAccessToken();
    if (refreshed) {
      return apiClient<T>(finalUrl, {
        ...options,
        params: undefined, // already encoded into finalUrl
        _isRetry: true,
      });
    }
    useAuthStore.getState().logout();
  }

  if (!response.ok) {
    let errorPayload: unknown;
    try {
      errorPayload = await response.json();
    } catch {
      errorPayload = undefined;
    }

    const message = extractErrorMessage(
      errorPayload,
      response.statusText || "Request failed"
    );
    const errors =
      errorPayload && typeof errorPayload === "object"
        ? (errorPayload as { errors?: unknown }).errors
        : undefined;

    throw new CustomError(message, response.status, errors);
  }

  return parseResponse<T>(response, responseType);
}
