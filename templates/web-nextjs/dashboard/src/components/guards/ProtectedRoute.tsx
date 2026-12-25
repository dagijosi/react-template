"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";

interface ProtectedRouteProps {
  children: ReactNode;
  requireOnboarding?: boolean;
}

export function ProtectedRoute({ children, requireOnboarding = true }: ProtectedRouteProps) {
  const router = useRouter();
  const pathname = usePathname();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isBootstrapping = useAuthStore((s) => s.isBootstrapping);
  const user = useAuthStore((s) => s.user);

  const needsOnboarding =
    requireOnboarding &&
    Boolean(user) &&
    !user?.isPlatformAdmin &&
    (user?.onboardingCompleted === false || !user?.organizationId);

  useEffect(() => {
    if (isBootstrapping) return;
    if (!isAuthenticated) {
      const returnTo = encodeURIComponent(pathname || "/");
      router.replace(`/login?returnTo=${returnTo}`);
      return;
    }
    if (needsOnboarding && pathname !== "/onboarding") {
      router.replace("/onboarding");
    }
  }, [isAuthenticated, isBootstrapping, needsOnboarding, pathname, router]);

  if (isBootstrapping || !isAuthenticated) {
    return (
      <div className="flex min-h-dvh items-center justify-center text-sm text-muted-foreground">
        Checking session...
      </div>
    );
  }

  return <>{children}</>;
}
