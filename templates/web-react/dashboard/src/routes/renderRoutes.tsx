import { Suspense, type ReactElement, type ReactNode } from "react";
import { Route } from "react-router-dom";
import { PermissionGuard } from "@/components/guards/PermissionGuard";
import { ProtectedRoute } from "@/components/guards/ProtectedRoute";
import { SEO } from "@/components/SEO";
import type { AppRoute, RouteWrapper } from "@/routes/types";

function DefaultFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center text-sm text-muted-foreground">
      Loading...
    </div>
  );
}

function applyWrappers(element: ReactNode, wrappers: RouteWrapper[]): ReactElement {
  return wrappers.reduceRight<ReactNode>(
    (acc, Wrapper) => <Wrapper>{acc}</Wrapper>,
    element
  ) as ReactElement;
}

function buildRouteElement(route: AppRoute): ReactElement | undefined {
  const {
    Component,
    layout: Layout,
    layoutMode = "outlet",
    wrappers = [],
    protected: isProtected,
    publicOnly,
    requiredPermissions,
    requiredRoles,
    requiredModule,
    meta,
    fallback,
  } = route;

  let content: ReactNode = null;

  if (Component) {
    content = (
      <Suspense fallback={fallback ?? <DefaultFallback />}>
        {meta && <SEO {...meta} />}
        <Component />
      </Suspense>
    );
  } else if (meta) {
    content = <SEO {...meta} />;
  }

  // Wrap with Layout when using explicit "children" mode
  if (Layout && layoutMode === "children") {
    content = (
      <Suspense fallback={fallback ?? <DefaultFallback />}>
        <Layout>{content}</Layout>
      </Suspense>
    );
  }

  // Build ordered wrapper chain: ProtectedRoute -> PermissionGuard -> custom wrappers
  const guardChain: RouteWrapper[] = [];

  if (isProtected || publicOnly) {
    const ProtectedWrapper: RouteWrapper = ({ children }) => (
      <ProtectedRoute publicOnly={publicOnly}>{children}</ProtectedRoute>
    );
    guardChain.push(ProtectedWrapper);
  }

  if (
    (requiredPermissions && requiredPermissions.length > 0) ||
    (requiredRoles && requiredRoles.length > 0) ||
    requiredModule
  ) {
    const PermissionWrapper: RouteWrapper = ({ children }) => (
      <PermissionGuard
        requiredPermissions={requiredPermissions}
        requiredRoles={requiredRoles}
        requiredModule={requiredModule}
      >
        {children}
      </PermissionGuard>
    );
    guardChain.push(PermissionWrapper);
  }

  const allWrappers = [...guardChain, ...wrappers];

  // If layout uses "outlet" mode, mount Layout as the route element with guards wrapped around it
  if (Layout && layoutMode === "outlet") {
    const outletElement = (
      <Suspense fallback={fallback ?? <DefaultFallback />}>
        <Layout />
      </Suspense>
    );
    return allWrappers.length > 0 ? applyWrappers(outletElement, allWrappers) : outletElement;
  }

  if (!content) return undefined;
  return allWrappers.length > 0 ? applyWrappers(content, allWrappers) : (content as ReactElement);
}

/**
 * Recursively transforms an `AppRoute[]` config into React Router `<Route>` elements.
 */
export function renderRoutes(routes: AppRoute[]): ReactElement[] {
  return routes.map((route, idx) => {
    const key = route.path ?? (route.index ? `index-${idx}` : `route-${idx}`);
    const element = buildRouteElement(route);

    if (route.index) {
      return <Route key={key} index element={element} />;
    }

    return (
      <Route key={key} path={route.path} element={element}>
        {route.children ? renderRoutes(route.children) : null}
      </Route>
    );
  });
}
