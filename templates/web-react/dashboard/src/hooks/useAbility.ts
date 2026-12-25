import { useCallback, useMemo } from "react";
import { useAuthStore } from "@/store/authStore";

export interface AbilityCheck {
  permission?: string;
  role?: string;
  entitlement?: string;
  allOf?: AbilityCheck[];
  anyOf?: AbilityCheck[];
}

function normalize(value: string): string {
  return value.trim().toLowerCase();
}

function matchesPermission(granted: string[], required: string): boolean {
  const req = normalize(required);
  return granted.some((perm) => {
    const p = normalize(perm);
    if (p === "*" || p === req) return true;
    if (p.endsWith(".*")) {
      const prefix = p.slice(0, -1);
      return req.startsWith(prefix);
    }
    return false;
  });
}

function evaluateAbility(
  check: AbilityCheck,
  ctx: {
    hasUser: boolean;
    isSuperAdmin: boolean;
    normalizedRole: string;
    permissions: string[];
    entitlements: string[];
  }
): boolean {
  if (!ctx.hasUser) return false;
  if (ctx.isSuperAdmin) return true;

  if (check.allOf && !check.allOf.every((sub) => evaluateAbility(sub, ctx))) return false;
  if (check.anyOf && !check.anyOf.some((sub) => evaluateAbility(sub, ctx))) return false;

  if (check.permission && !matchesPermission(ctx.permissions, check.permission)) {
    return false;
  }

  if (check.role && ctx.normalizedRole !== normalize(check.role)) {
    return false;
  }

  if (check.entitlement && !ctx.entitlements.includes(normalize(check.entitlement))) {
    return false;
  }

  return true;
}

/**
 * Centralized RBAC & entitlement hook.
 * Supports:
 * - `permission` (including `*` and `domain.*` wildcards)
 * - normalized `role`
 * - subscription `entitlement` flags
 * - `allOf` / `anyOf` combinators
 * - `superadmin` bypass
 */
export function useAbility() {
  const user = useAuthStore((s) => s.user);
  const isBootstrapping = useAuthStore((s) => s.isBootstrapping);

  const normalizedRole = user?.role ? normalize(user.role) : "";
  const isSuperAdmin =
    normalizedRole === "superadmin" || Boolean(user?.isPlatformAdmin);
  const permissions = useMemo(() => user?.permissions ?? [], [user]);
  const entitlements = useMemo(
    () => (user?.entitlements ?? []).map(normalize),
    [user]
  );

  const can = useCallback(
    (check: AbilityCheck): boolean =>
      evaluateAbility(check, {
        hasUser: Boolean(user),
        isSuperAdmin,
        normalizedRole,
        permissions,
        entitlements,
      }),
    [user, isSuperAdmin, normalizedRole, permissions, entitlements]
  );

  return {
    can,
    isSuperAdmin,
    isBootstrapping,
    role: normalizedRole,
    permissions,
    entitlements,
  };
}
