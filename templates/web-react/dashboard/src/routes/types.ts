import type { ComponentType, LazyExoticComponent, ReactNode } from "react";
import type { RouteMeta } from "@/components/SEO";

export type RouteComponent =
  | ComponentType<Record<string, unknown>>
  | LazyExoticComponent<ComponentType<Record<string, unknown>>>;

export type RouteWrapper = ComponentType<{ children: ReactNode }>;

/**
 * Explicit layout mode so `renderRoutes` never relies on `Function.length`:
 * - "children": layout renders `{children}`
 * - "outlet":   layout renders React Router `<Outlet />`
 */
export type LayoutMode = "children" | "outlet";

export interface AppRoute {
  path?: string;
  index?: boolean;
  Component?: RouteComponent;
  layout?: RouteComponent;
  layoutMode?: LayoutMode;
  wrappers?: RouteWrapper[];
  protected?: boolean;
  publicOnly?: boolean;
  requiredPermissions?: string[];
  requiredRoles?: string[];
  requiredModule?: string;
  meta?: RouteMeta;
  fallback?: ReactNode;
  children?: AppRoute[];
}

export function createRoute(route: AppRoute): AppRoute {
  return route;
}
