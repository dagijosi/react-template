import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAbility } from "@/hooks/useAbility";
import { ROUTES } from "@/routes/routeConstants";

interface PermissionGuardProps {
  children: ReactNode;
  requiredPermissions?: string[];
  requiredRoles?: string[];
  requiredModule?: string;
  redirectTo?: string;
}

/**
 * Route-level RBAC and module/entitlement guard.
 */
export function PermissionGuard({
  children,
  requiredPermissions,
  requiredRoles,
  requiredModule,
  redirectTo = ROUTES.UNAUTHORIZED,
}: PermissionGuardProps) {
  const { can, isBootstrapping } = useAbility();

  if (isBootstrapping) return null;

  const hasPermissions =
    !requiredPermissions ||
    requiredPermissions.length === 0 ||
    requiredPermissions.every((permission) => can({ permission }));

  const hasRoles =
    !requiredRoles ||
    requiredRoles.length === 0 ||
    requiredRoles.some((role) => can({ role }));

  const hasModule = !requiredModule || can({ entitlement: requiredModule });

  if (!hasPermissions || !hasRoles || !hasModule) {
    return <Navigate to={redirectTo} replace />;
  }

  return <>{children}</>;
}
