import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { ROUTES } from "@/routes/routeConstants";
import { useAuthStore } from "@/store/authStore";

interface ProtectedRouteProps {
  children: ReactNode;
  publicOnly?: boolean;
  /** Enforce org creation / onboarding gate before entering protected routes. */
  requireOnboarding?: boolean;
}

function getSafeReturnTo(search: string): string | null {
  const params = new URLSearchParams(search);
  const returnTo = params.get("returnTo");
  if (!returnTo) return null;
  if (returnTo.startsWith("/") && !returnTo.startsWith("//")) {
    return returnTo;
  }
  return null;
}

export function ProtectedRoute({
  children,
  publicOnly = false,
  requireOnboarding = true,
}: ProtectedRouteProps) {
  const location = useLocation();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isBootstrapping = useAuthStore((s) => s.isBootstrapping);
  const user = useAuthStore((s) => s.user);

  if (isBootstrapping) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-sm text-muted-foreground">
        Checking session...
      </div>
    );
  }

  // Public-only routes (e.g. /login) redirect authenticated users safely away
  if (publicOnly) {
    if (isAuthenticated) {
      const safeTarget = getSafeReturnTo(location.search) ?? ROUTES.DASHBOARD;
      return <Navigate to={safeTarget} replace />;
    }
    return <>{children}</>;
  }

  // Protected routes redirect guests to /login preserving original location
  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  // Optional org-creation / onboarding completion gate (bypassed for platform admins)
  const needsOnboarding =
    requireOnboarding &&
    user &&
    !user.isPlatformAdmin &&
    (user.onboardingCompleted === false || !user.organizationId);

  if (needsOnboarding && location.pathname !== ROUTES.ONBOARDING) {
    return <Navigate to={ROUTES.ONBOARDING} replace />;
  }

  return <>{children}</>;
}
