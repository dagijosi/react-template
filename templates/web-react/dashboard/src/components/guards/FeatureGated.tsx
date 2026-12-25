import type { ReactNode } from "react";
import { useAbility, type AbilityCheck } from "@/hooks/useAbility";

interface FeatureGatedProps extends AbilityCheck {
  children: ReactNode;
  fallback?: ReactNode;
}

/**
 * Declarative UI gating component.
 * Returns `null` while auth/bootstrap is still loading to avoid UI flicker.
 */
export function FeatureGated({
  children,
  fallback = null,
  permission,
  role,
  entitlement,
  allOf,
  anyOf,
}: FeatureGatedProps) {
  const { can, isBootstrapping } = useAbility();

  if (isBootstrapping) return null;

  const allowed = can({ permission, role, entitlement, allOf, anyOf });
  return <>{allowed ? children : fallback}</>;
}
