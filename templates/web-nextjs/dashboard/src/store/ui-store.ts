"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ProjectStatus } from "@/data/demo";

export type ProjectFilter = "all" | ProjectStatus;

interface UiState {
  sidebarCollapsed: boolean;
  mobileMenuOpen: boolean;
  projectFilter: ProjectFilter;
  projectSearch: string;
  toggleSidebar: () => void;
  setMobileMenuOpen: (open: boolean) => void;
  setProjectFilter: (filter: ProjectFilter) => void;
  setProjectSearch: (search: string) => void;
  resetProjectFilters: () => void;
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      sidebarCollapsed: false,
      mobileMenuOpen: false,
      projectFilter: "all",
      projectSearch: "",
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setMobileMenuOpen: (mobileMenuOpen) => set({ mobileMenuOpen }),
      setProjectFilter: (projectFilter) => set({ projectFilter }),
      setProjectSearch: (projectSearch) => set({ projectSearch }),
      resetProjectFilters: () => set({ projectFilter: "all", projectSearch: "" }),
    }),
    {
      name: "dashboard-ui-state",
      partialize: (state) => ({
        sidebarCollapsed: state.sidebarCollapsed,
        projectFilter: state.projectFilter,
      }),
    }
  )
);
