export type QueryFilters = Record<string, string | number | boolean | undefined | null>;

/**
 * Centralized TanStack Query key factories.
 * Pattern:
 *   all:     ["domain"]
 *   lists:   () => [...all, "list"]
 *   list:    (filters) => [...lists(), filters]
 *   details: () => [...all, "detail"]
 *   detail:  (id) => [...details(), id]
 */
export const queryKeys = {
  auth: {
    all: ["auth"] as const,
    me: () => [...queryKeys.auth.all, "me"] as const,
    bootstrap: () => [...queryKeys.auth.all, "bootstrap"] as const,
  },
  projects: {
    all: ["projects"] as const,
    lists: () => [...queryKeys.projects.all, "list"] as const,
    list: (filters?: QueryFilters) => [...queryKeys.projects.lists(), filters ?? {}] as const,
    details: () => [...queryKeys.projects.all, "detail"] as const,
    detail: (id: string) => [...queryKeys.projects.details(), id] as const,
  },
} as const;
