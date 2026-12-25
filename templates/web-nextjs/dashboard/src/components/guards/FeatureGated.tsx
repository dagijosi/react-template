"use client";

import type { ReactNode } from "react";
import { useAbility, type AbilityCheck } from "@/hooks/useAbility";

interface FeatureGatedProps extends AbilityCheck {
  children: ReactNode;
  fallback?: ReactNode;
}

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
  return <>{can({ permission, role, entitlement, allOf, anyOf }) ? children : fallback}</>;
}
