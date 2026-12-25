export const ROUTES = {
  OVERVIEW: "/",
  DASHBOARD: "/",
  LOGIN: "/login",
  ONBOARDING: "/onboarding",
  PROJECTS: "/projects",
  COMPONENTS: "/components",
  SETTINGS: "/settings",
  UNAUTHORIZED: "/unauthorized",
} as const;

export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES];
