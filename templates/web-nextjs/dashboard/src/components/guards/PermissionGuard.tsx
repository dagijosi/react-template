"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAbility } from "@/hooks/useAbility";
import type { ReactNode } from "react";

interface PermissionGuardProps {
  children: ReactNode;
  requiredPermissions?: string[];
  requiredRoles?: string[];
  requiredModule?: string;
  redirectTo?: string;
}

export function PermissionGuard({
  children,
  requiredPermissions,
  requiredRoles,
  requiredModule,
  redirectTo = "/unauthorized",
}: PermissionGuardProps) {
  const router = useRouter();
  const { can, isBootstrapping } = useAbility();

  const hasPermissions =
    !requiredPermissions?.length ||
    requiredPermissions.every((permission) => can({ permission }));
  const hasRoles =
    !requiredRoles?.length || requiredRoles.some((role) => can({ role }));
  const hasModule = !requiredModule || can({ entitlement: requiredModule });
  const allowed = hasPermissions && hasRoles && hasModule;

  useEffect(() => {
    if (!isBootstrapping && !allowed) {
      router.replace(redirectTo);
    }
  }, [isBootstrapping, allowed, redirectTo, router]);

  if (isBootstrapping || !allowed) return null;
  return <>{children}</>;
}
