"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  clearTenantContext,
  clearTokens,
  setTenantContext,
  setTokens,
} from "@/utils/token";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: string;
  permissions: string[];
  entitlements?: string[];
  organizationId?: string | null;
  branchId?: string | null;
  isPlatformAdmin?: boolean;
  onboardingCompleted?: boolean;
}

interface AuthPayload {
  user: AuthUser;
  accessToken: string;
  refreshToken?: string;
}

interface AuthState {
  isAuthenticated: boolean;
  isBootstrapping: boolean;
  user: AuthUser | null;
  setBootstrapping: (value: boolean) => void;
  setAuth: (payload: AuthPayload) => void;
  updateUser: (patch: Partial<AuthUser>) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      isBootstrapping: false,
      user: null,

      setBootstrapping: (isBootstrapping) => set({ isBootstrapping }),

      setAuth: ({ user, accessToken, refreshToken }) => {
        setTokens(accessToken, refreshToken);
        setTenantContext(user.organizationId ?? null, user.branchId ?? null);
        set({
          isAuthenticated: true,
          isBootstrapping: false,
          user,
        });
      },

      updateUser: (patch) =>
        set((state) => {
          if (!state.user) return state;
          const nextUser = { ...state.user, ...patch };
          if ("organizationId" in patch || "branchId" in patch) {
            setTenantContext(nextUser.organizationId ?? null, nextUser.branchId ?? null);
          }
          return { user: nextUser };
        }),

      logout: () => {
        clearTokens();
        clearTenantContext();
        set({
          isAuthenticated: false,
          isBootstrapping: false,
          user: null,
        });
      },
    }),
    {
      name: "saas-auth-store",
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        user: state.user,
      }),
    }
  )
);
