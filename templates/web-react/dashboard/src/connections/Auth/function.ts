import { client } from "@/connections/client";
import type { AuthUser } from "@/store/authStore";

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: AuthUser;
  accessToken: string;
  refreshToken?: string;
}

export interface SwitchContextInput {
  organizationId: string;
  branchId?: string | null;
}

export interface BootstrapResponse {
  user: AuthUser;
  organizations: { id: string; name: string }[];
}

export const authApi = {
  login: (input: LoginInput) =>
    client.post<AuthResponse>("/auth/login", input, {
      skipAuth: true,
      skipContextHeaders: true,
    }),

  logout: () => client.post<void>("/auth/logout"),

  me: () => client.get<AuthUser>("/auth/me"),

  bootstrap: () => client.get<BootstrapResponse>("/auth/bootstrap"),

  refresh: (refreshToken: string) =>
    client.post<Pick<AuthResponse, "accessToken" | "refreshToken">>(
      "/auth/refresh",
      { refreshToken },
      { skipAuth: true, skipContextHeaders: true }
    ),

  switchContext: (input: SwitchContextInput) =>
    client.post<AuthUser>("/auth/switch-context", input),
};
